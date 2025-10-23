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
import MapLandingView from '@/views/MapLandingView.vue';
import MapLandingPopup from '@/views/MapLandingPopup.vue';
import MapPlaceListView from '@/views/MapPlaceListView.vue';
import MapPlaceDetailView from '@/views/MapPlaceDetailView.vue';
import BlogReviewView from '@/views/BlogReviewView.vue';
import BlogReviewDetailView from '@/views/BlogReviewDetailView.vue';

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
    {
        path: '/map/landing',
        name: 'mapLanding',
        component: MapLandingView,
    },
    {
        path: '/map/landingPopup',
        name: 'mapLandingPopup',
        component: MapLandingPopup,
    },
    {
        path: '/map/placeList',
        name: 'MapPlaceList',
        component: MapPlaceListView,
    },
    {
        path: '/map/placeDetail',
        name: 'MapPlaceDetail',
        component: MapPlaceDetailView,
    },
    {
        path: '/map/blogReview',
        name: 'BlogReview',
        component: BlogReviewView,
    },
    {
        path: '/map/blogReviewDetail',
        name: 'BlogReviewDetail',
        component: BlogReviewDetailView,
    }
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