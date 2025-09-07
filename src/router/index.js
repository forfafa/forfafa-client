import { createRouter, createWebHistory } from 'vue-router'

// views
import LoginView from '@/views/LoginView.vue';
import MainView from '@/views/MainView.vue';
import LocaListView from '@/views/LocaListView.vue';
import welcome from '@/views/WelcomeView.vue';

// components
import SafetyMsgComponent from '@/components/SafetyMsgComponent.vue';
import smsVerify from '@/components/PhoneVerificationComponent.vue';

const routes = [
    {
        path: '/',
        redirect: '/main'  // 기본 접속 시 로그인 페이지로 리다이렉트
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginView
    },
    {
        path: '/main',
        name: 'Main',
        component: MainView,
    },
    {
        path: '/login/locaList',
        name: 'LocaList',
        component: LocaListView,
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
        component: smsVerify,
    },
    {
        path: '/login/welcome',
        name: 'welcome',
        component: welcome,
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
