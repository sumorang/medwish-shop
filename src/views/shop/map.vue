<template>
  <div ref="mapContainer" style="width: 100%; height: 800px;"></div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const mapContainer = ref(null);
let googleMap = null;

onMounted(() => {
  const google = window.google; // 确保谷歌地图API已加载
  if (google) {
    googleMap = new google.maps.Map(mapContainer.value, {
      center: { lat: -34.397, lng: 150.644 },
      zoom: 8,
    });
    console.log(google, googleMap);
    return;
    //
    google.maps.event.addListener(googleMap, 'click', async (event) => {
      // 点击出现图标
      // const { AdvancedMarkerElement } = await google.maps.importLibrary('marker')
      // Marker && Marker.setMap(null)
      // Marker = new AdvancedMarkerElement({
      //   position: event.latLng,
      //   map: googleMap,
      // })
      // 获取详细的地址
      const Geocoder = new google.maps.Geocoder(googleMap)
      Geocoder.geocode({
        'latLng': event.latLng,
      }, (results, status) => {
        if (results && results[0]?.formatted_address) {
          searchQuery.value = results[0].formatted_address
          latitude.value = event.latLng.lat()
          longitude.value = event.latLng.lng()
          showpredictionsList.value = false
        }
      })
    });
  }
});
</script>

<style></style>
