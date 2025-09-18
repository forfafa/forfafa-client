import { createRouter, createWebHistory } from 'vue-router'

// views
// --login 관련
import LoginView from '@/views/LoginView.vue';
import MainView from '@/views/MainView.vue';
import LocaListView from '@/views/LocaListView.vue';
import welcome from '@/views/WelcomeView.vue';
import addKid from '@/views/AddKidView.vue';
import SetLocationView from '@/views/SetLocationView.vue';

// --map 관련
import mapLandingView from '@/views/mapLandingView.vue';
import MapPlaceListView from '@/views/mapPlaceListView.vue';
import mapPlaceDetailView from '@/views/mapPlaceDetailView.vue';

// components
import SafetyMsgComponent from '@/components/SafetyMsgComponent.vue';
import smsVerify from '@/components/PhoneVerificationComponent.vue';

const routes = [
    {
        path: '/',
        name: 'MainView',
        component: MainView
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginView
    },
    {
        path: '/login/locaList',
        name: 'LocaList',
        component: LocaListView,
    },
    {
        path: '/login/set Location',
        name: 'SetLocation',
        component: SetLocationView,
    },
    {
        path: '/login/safetyMsg',
        name: 'safetyMsg',
        component: SafetyMsgComponent,
    },
    {
        path: '/login/smsVerify',
        name: 'smsVerify',
        component: smsVerify,
    },
    {
        path: '/login/addKid',
        name: 'addKid',
        component: addKid,
    },
    {
        path: '/login/welcome',
        name: 'welcome',
        component: welcome,
    },
    {
        path: '/map/landing',
        name: 'mapLanding',
        component: mapLandingView,
    },
    {
        path: '/map/placeList',
        name: 'mapPlaceList',
        component: MapPlaceListView,
    },
    {
        path: '/map/placeDetail',
        name: 'mapPlaceDetail',
        component: mapPlaceDetailView,
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 인증 라우터 가드 예시
router.beforeEach((to, from, next) => {
    const isAuthenticated = !!localStorage.getItem('token')  // 토큰 존재하면 인증된 상태
    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login')
    } else {
        next()
    }
})



export default router
