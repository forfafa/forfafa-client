import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue';
import MainView from '@/views/MainView.vue';
import LocaListView from '@/views/LocaListView.vue';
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
        path: '/locaList',
        name: 'LocaList',
        component: LocaListView,
    },
    {
        path: '/safetyMsg',
        name: 'safetyMsg',
        component: SafetyMsgComponent,
    },
    {
        path: '/smsVerify',
        name: 'smsVerify',
        component: smsVerify,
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
