/* eslint-disable */
import Vue from 'vue';
import  { createRouter, createWebHistory }  from 'vue-router';
import LoginPage from '@/views/LoginPage.vue';
import RegistPage from '@/views/RegistPage.vue';
import AgreePage from '@/views/AgreePage.vue';
import RegionPage from '@/views/RegionPage.vue';
import LocationPage from '@/views/LocationPage.vue';
import InfoChildPage from '@/views/InfoChildPage.vue';
import RegistMemberPage from '@/views/RegistMemberPage.vue';
import CommunityPage from '@/views/CommunityPage.vue';
import MyPage from '@/views/MyPage.vue';
import HomePage from '@/views/Home.vue';

// --map 관련
import mapLandingView from '@/views/mapLandingView.vue';
import MapPlaceListView from '@/views/mapPlaceListView.vue';
import mapPlaceDetailView from '@/views/mapPlaceDetailView.vue';

const routes = [
  { path: '/', component: LoginPage },
  { path: '/home', component: HomePage },
  { path: '/regist', component: RegistPage },
  { path: '/agree', component: AgreePage },
  { path: '/region', component: RegionPage },
  { path: '/location', component: LocationPage },
  { path: '/infoChild', component: InfoChildPage },
  { path: '/registMember', component: RegistMemberPage },
  { path: '/community', component: CommunityPage },
  { path: '/mypage', component: MyPage },
  { path: '/map/landing', name: 'mapLanding', component: mapLandingView },
  { path: '/map/placeList', name: 'mapPlaceList', component: MapPlaceListView },
  { path: '/map/placeDetail', name: 'mapPlaceDetail', component: mapPlaceDetailView },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 인증 라우터 가드 예시
router.beforeEach((to, from, next) => {
    const isAuthenticated = !!localStorage.getItem('SESSION_KEY')  // 토큰 존재하면 인증된 상태
    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/')
    } else {
        next()
    }
})

export default router;
