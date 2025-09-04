<template>
  <div class="footer-fixed">
    <a href="/" class="footer-item">
      <div class="icon-container">
        <font-awesome-icon icon="home" />
      </div>
      <span class="footer-text">홈</span>
    </a>
    <a href="/parenting-support" class="footer-item">
      <div class="icon-container">
        <font-awesome-icon icon="baby" />
      </div>
      <span class="footer-text">육아지도</span>
    </a>
    <a href="/community" class="footer-item">
      <div class="icon-container">
        <font-awesome-icon icon="users" />
      </div>
      <span class="footer-text">소모임</span>
    </a>
    <a href="/parenting-guide" class="footer-item">
      <div class="icon-container">
        <font-awesome-icon icon="book" />
      </div>
      <span class="footer-text">커뮤니티</span>
    </a>
    <a href="/mypage" class="footer-item">
      <div class="icon-container">
        <font-awesome-icon icon="user" />
      </div>
      <span class="footer-text">나의활동</span>
    </a>

    <p>&copy; 2025 Forfafa. All rights reserved.</p>
  </div>
</template>

<script>
export default {
  name: 'SiteFooter',
};
</script>

<style scoped>
.footer-fixed {
  position: fixed;
  bottom: 0;
  width: 100%;
  background-color: #ff6800; /* 배경색 변경 가능 */
  padding: 10px 20px; /* 패딩 추가 */
  box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1); /* 그림자 효과 */
}

.footer-item {
  display: inline-block;
  text-align: center;
  margin: 0 10px;
  color: #fff; /* 텍스트 색상 변경 가능 */
  text-decoration: none;
}

.icon-container {
  width: 40px;
  height: 40px;
  background-color: #ffffff; /* 아이콘 배경색 */
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 5px;
}

.footer-text {
  font-size: 12px; /* 글씨 크기 변경 가능 */
}
</style>