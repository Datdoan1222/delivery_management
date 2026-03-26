'use client';

import { updateInfoStore } from '@/actions/stores';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CheckCircle, Loader2, MapPin, Search } from 'lucide-react';
import 'mapbox-gl/dist/mapbox-gl.css';
import qs from 'qs';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState, useTransition } from 'react';
import Map, { Marker } from 'react-map-gl/mapbox';
import { toast } from 'sonner';

interface Prediction {
  place_id: string;
  description: string;
}

interface PlaceDetail {
  result: {
    formatted_address: string;
    geometry: { location: { lat: number; lng: number } };
  };
}

// Lấy tọa độ của user (string: "lat,lng")
async function getUserLocation(): Promise<string | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        resolve(`${latitude},${longitude}`);
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 5000 },
    );
  });
}

async function fetchDataAutoComplete(query: string, location?: string): Promise<Prediction[]> {
  const queryParams = qs.stringify(
    {
      input: query,
      ...(location && { location }),
      radius: 10000, // Tăng radius lên 10km
      limit: 10,
      more_compound: true,
      api_key: process.env.NEXT_PUBLIC_GOONG_API_KEY,
    },
    { addQueryPrefix: true },
  );

  try {
    const res = await fetch(`https://rsapi.goong.io/place/autocomplete${queryParams}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data.predictions || [];
  } catch (error) {
    console.error('Error fetching autocomplete data:', error);
    throw error;
  }
}

async function fetchPlaceDetail(
  placeId: string,
  location?: string,
): Promise<PlaceDetail['result']> {
  const queryParams = qs.stringify(
    {
      place_id: placeId,
      ...(location && { location }),
      api_key: process.env.NEXT_PUBLIC_GOONG_API_KEY,
    },
    { addQueryPrefix: true },
  );

  try {
    const res = await fetch(`https://rsapi.goong.io/place/detail${queryParams}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data: PlaceDetail = await res.json();
    return data.result;
  } catch (error) {
    console.error('Error fetching place detail:', error);
    throw error;
  }
}

async function fetchReverseGeocode(
  lat: number,
  lng: number,
): Promise<ReverseGeocodeResult['results'][0] | null> {
  const queryParams = qs.stringify(
    {
      latlng: `${lat},${lng}`,
      api_key: process.env.NEXT_PUBLIC_GOONG_API_KEY,
    },
    { addQueryPrefix: true },
  );

  try {
    const res = await fetch(`https://rsapi.goong.io/geocode${queryParams}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data: ReverseGeocodeResult = await res.json();
    return data.results[0] || null;
  } catch (error) {
    console.error('Error fetching reverse geocode:', error);
    return null;
  }
}

interface ReverseGeocodeResult {
  results: {
    formatted_address: string;
    geometry: { location: { lat: number; lng: number } };
  }[];
  status: string;
}

interface MapAddressPickerFormProps {
  storeId: number;
  currentAddress?: string;
  currentLocation?: string;
}

export default function MapAddressPickerForm({
  storeId,
  currentAddress,
  currentLocation,
}: MapAddressPickerFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Prediction[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<{
    address: string;
    lat: number;
    lng: number;
  } | null>(null);
  const [cachedUserLocation, setCachedUserLocation] = useState<string | null>(null);

  // Khởi tạo viewState từ currentLocation nếu có
  const [viewState, setViewState] = useState(() => {
    if (currentLocation) {
      const [lat, lng] = currentLocation.split(',').map(Number);
      return {
        longitude: lng,
        latitude: lat,
        zoom: 15,
      };
    }
    return {
      longitude: 105.8342,
      latitude: 21.0278,
      zoom: 10,
    };
  });

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSelect = useCallback(async (item: Prediction) => {
    try {
      setSearch(item.description);
      setSuggestions([]);
      setIsLoading(true);

      // Use cached location if available
      const userLocation = cachedUserLocation || (await getUserLocation());
      if (userLocation && !cachedUserLocation) {
        setCachedUserLocation(userLocation);
      }
      const detail = await fetchPlaceDetail(item.place_id, userLocation || undefined);

      if (detail) {
        setSelectedPlace({
          address: detail.formatted_address,
          lat: detail.geometry.location.lat,
          lng: detail.geometry.location.lng,
        });

        // Cập nhật viewState để map tập trung vào địa chỉ đã chọn
        setViewState((prev) => ({
          ...prev,
          longitude: detail.geometry.location.lng,
          latitude: detail.geometry.location.lat,
          zoom: 15,
        }));
      }
    } catch (err) {
      console.error('Error fetching place detail:', err);
      toast.error('Không lấy được chi tiết địa chỉ.');
      setSelectedPlace(null);
    } finally {
      setIsLoading(false);
    }
  }, [cachedUserLocation]);

  const handleConfirm = useCallback(() => {
    if (!selectedPlace) {
      toast.error('Vui lòng chọn một địa chỉ trước khi xác nhận.');
      return;
    }

    startTransition(async () => {
      const response = await updateInfoStore({
        storeId,
        address: selectedPlace.address,
        location: `${selectedPlace.lat},${selectedPlace.lng}`,
      });
      if (response.status) {
        toast.success(response.message || 'Cập nhật địa chỉ cửa hàng thành công');
        router.refresh();
        setIsOpen(false);
      } else {
        toast.error(response.message || 'Cập nhật địa chỉ thất bại');
      }
    });
  }, [selectedPlace, storeId, startTransition, router]);

  // Khởi tạo selectedPlace từ currentAddress và currentLocation
  useEffect(() => {
    if (currentAddress && currentLocation) {
      const [lat, lng] = currentLocation.split(',').map(Number);
      setSelectedPlace({
        address: currentAddress,
        lat,
        lng,
      });
      setSearch(currentAddress);
    }
  }, [currentAddress, currentLocation]);

  // Cache user location on mount
  useEffect(() => {
    if (!cachedUserLocation) {
      getUserLocation().then((location) => {
        if (location) {
          setCachedUserLocation(location);
        }
      });
    }
  }, [cachedUserLocation]);

  useEffect(() => {
    if (search.length < 3) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        // Use cached location if available, otherwise fetch
        const userLocation = cachedUserLocation || (await getUserLocation());
        if (userLocation && !cachedUserLocation) {
          setCachedUserLocation(userLocation);
        }
        const results = await fetchDataAutoComplete(search, userLocation || undefined);
        setSuggestions(results);
      } catch (error) {
        console.error('Error fetching autocomplete:', error);
        setSuggestions([]);
        toast.error('Không thể tải dữ liệu địa chỉ');
      } finally {
        setIsLoading(false);
      }
    }, 300); // Giảm từ 500ms xuống 300ms để tăng tốc độ

    return () => clearTimeout(timer);
  }, [search, cachedUserLocation]);

  const handleMapClick = useCallback(async (event: any) => {
    const { lng, lat } = event.lngLat;
    console.log('Map clicked at:', lat, lng);

    const place = await fetchReverseGeocode(lat, lng);
    if (place) {
      setSelectedPlace({
        address: place.formatted_address,
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
      });
      // setSearch(place.formatted_address);
      setViewState((prev) => ({
        ...prev,
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      }));
    } else {
      toast.error('Không thể lấy thông tin địa chỉ từ tọa độ này.');
    }
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="absolute top-2 right-2 h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-white/90 backdrop-blur-sm border-2 shadow-sm hover:shadow-md"
        >
          <MapPin className="w-4 h-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-4xl max-h-[90vh] p-0 flex flex-col gap-0">
        <DialogHeader className="px-6 py-4 border-b ">
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="p-2.5 bg-primary/15 rounded-xl">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold">Chọn địa chỉ cửa hàng</h2>
              <DialogDescription className="mt-1">
                Tìm kiếm và xác nhận vị trí chính xác cho cửa hàng của bạn
              </DialogDescription>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden min-h-[500px]">
          {/* Left Panel - Search and Info */}
          <div className="w-full lg:w-2/5 p-6 flex flex-col gap-4 border-r overflow-y-auto">
            {/* Search Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Search className="w-4 h-4" />
                Tìm kiếm địa chỉ
              </div>

              <div className="relative">
                <Command className="rounded-xl border-2 shadow-sm">
                  <CommandInput
                    placeholder="Nhập tên đường, quận, thành phố..."
                    value={search}
                    onValueChange={setSearch}
                    className="h-12"
                  />
                  {(isLoading || suggestions.length > 0) && (
                    <CommandList className="absolute top-full left-0 right-0 z-50 bg-background border-2 border-t-0 rounded-b-xl shadow-xl max-h-64 overflow-y-auto">
                      {isLoading ? (
                        <div className="flex items-center justify-center p-6">
                          <Loader2 className="w-5 h-5 animate-spin mr-3 text-primary" />
                          <span className="text-sm font-medium">Đang tìm kiếm...</span>
                        </div>
                      ) : (
                        <>
                          <CommandEmpty className="py-6 text-center text-muted-foreground">
                            Không tìm thấy địa chỉ phù hợp
                          </CommandEmpty>
                          <CommandGroup heading="Kết quả tìm kiếm">
                            {suggestions.map((prediction) => (
                              <CommandItem
                                key={prediction.place_id}
                                value={prediction.description}
                                onSelect={() => handleSelect(prediction)}
                                className="cursor-pointer py-3 px-4 hover:bg-primary/5 transition-colors"
                              >
                                <MapPin className="w-4 h-4 mr-3 text-muted-foreground" />
                                <span className="text-sm">{prediction.description}</span>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </>
                      )}
                    </CommandList>
                  )}
                </Command>
              </div>
            </div>

            {/* Selected Address Display */}
            {selectedPlace && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-green-800 mb-1">Địa chỉ đã chọn</p>
                    <p className="text-sm text-green-700 leading-relaxed break-words">
                      {selectedPlace.address}
                    </p>
                    <p className="text-xs text-green-600 mt-2 font-mono">
                      {selectedPlace.lat.toFixed(6)}, {selectedPlace.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <h4 className="text-sm font-semibold text-blue-800 mb-2">Hướng dẫn</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Nhập địa chỉ vào ô tìm kiếm</li>
                <li>• Chọn địa chỉ từ danh sách gợi ý</li>
                <li>• Kiểm tra vị trí trên bản đồ</li>
                <li>• Nhấn &quot;Xác nhận&quot; để lưu</li>
              </ul>
            </div>
          </div>

          {/* Right Panel - Map */}
          <div className="flex-1 min-h-[400px] bg-gray-50 relative">
            <div className="absolute inset-0">
              <Map
                {...viewState}
                onClick={handleMapClick}
                onMove={(evt) => setViewState(evt.viewState)}
                mapStyle={`https://tiles.goong.io/assets/goong_map_web.json?api_key=${
                  process.env.NEXT_PUBLIC_MAPBOX_TOKEN
                }`}
                mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
                style={{
                  width: '100%',
                  height: '100%',
                }}
              >
                {selectedPlace && (
                  <Marker
                    longitude={selectedPlace.lng}
                    latitude={selectedPlace.lat}
                    anchor="bottom"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 bg-red-500 rounded-full border-3 border-white shadow-lg flex items-center justify-center animate-pulse">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-red-500 rotate-45"></div>
                    </div>
                  </Marker>
                )}
              </Map>
            </div>

            {!selectedPlace && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Chọn địa chỉ để xem trên bản đồ
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t bg-gray-50/50 flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
            Hủy bỏ
          </Button>
          <Button type="button" onClick={handleConfirm} disabled={!selectedPlace || isPending}>
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Đang lưu...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Xác nhận địa chỉ
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
