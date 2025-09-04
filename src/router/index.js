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
  { path: '/mypage', component: MyPage }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
