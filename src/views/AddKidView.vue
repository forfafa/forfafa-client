<template>
  <div class="loca_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="addKid_boxfxp " >
          <p class="headTitle">정보입력</p>
        </div>
        <div class="addKid_boxe4z flexType2" >
          <p class="must"></p>
          <p class="title">부모등록</p>
        </div>
        <div class="addKid_boxli6 ">
          <div class="infoBox flexCol">
            <div class="info info1 flexType1 ">
              <img src="@/assets/src/category_1.png" alt="img">
            </div>
            <div class="info info2 ">
              <div class="flexType4">
                <p class="category ">닉네임</p>
                <div class="flexCol">
                  <input type="search"
                         class="nickName"
                         placeholder="닉네임을 입력해 주세요" name="" id="">
                  <p class="msg">닉네임은 한글 최대 6글자, 영문 12글자</p>
                </div>
              </div>
            </div>
            <div class="info info3 flexType2">
              <p class="category ">생년월일</p>
              <input type="date"
                     class="birth"
                     placeholder="생년월일을 입력해 주세요" name="" id="">
            </div>
          </div>
          <div class="addKid_boxe5z flexType3" >
            <div class="left flexType2">
              <p class="notmust"></p>
              <p class="title">자녀등록</p>
            </div>
            <button type="button" class="addKidBtn btnType3-2" @click="addKid">
              <i class="fa-solid fa-plus"></i>
              추가
            </button>
          </div>
          <div class="addkid_box1od">
            <div class="kidsInfoBox ">
              <div class="kidsInfo info4 " name="kidsInfo"
                   v-for="(kid, index) in kids"
                   :key="index">
                <i class="fa-solid fa-xmark removeKidInfo" name=""
                   v-show="kids.length > 1 && index !== 0"
                  @click="removeKid(index)"></i>
                <div class="element flexType2">
                  <p class="category ">닉네임</p>
                  <input type="search"
                         class="nickName"
                         placeholder="닉네임을 입력해 주세요" name="" id="">
                </div>
                <div class="element flexType2">
                  <div class="left flexType2">
                    <p class="category ">생년월일</p>
                    <input type="date"
                           class="birth"
                           placeholder="생년월일을 입력해 주세요" name="" id="">
                  </div>
                  <div class="right kidSet_boxpq8"  >
                    <button type="button"
                            class="btnType3-2 boy"
                            name="kidSet"
                            :class="{ active: kid.setActive == 'boy' }"
                            @click="setActive('boy')">남</button>
                    <button type="button"
                            class="btnType3-2 girl"
                            name="kidSet"
                            :class="{ active: kid.setActive == 'girl' }"
                            @click="setActive('girl')">여</button>
                  </div>

                </div>

              </div>
<!--              <div class="kidsInfo info5">-->

<!--              </div>-->
            </div>
          </div>
          <button type="button" class="btnTypeMain">다음</button>
        </div>
      </form>
    </div>
  </div>
</template>


<script>
import $ from 'jquery';


// import AddKid from '@/views/AddKidView.vue'

export default {
  // components: { AddKid },

  mounted() {
    $(document).on('click', '.kidSet_boxpq8 button', function() {
      const $btn = $(this);
      const $parent = $btn.closest('.kidSet_boxpq8');

      $parent.find('button').removeClass('active');
      $btn.addClass('active');
    });
  },
  data() {
    return {
      code: '',
      state: '',
      password: '',
      error: '',
      showModal: false,
      kids: [
        { activeKid: null }
      ],
      activeKid: null,
    }
  },
  methods: {
    addKid() {
      this.kids.push({ activeKid: null });
    },
    removeKid(index) {
      if (this.kids.length > 1) {
        this.kids.splice(index, 1);
      }
    },
    setActive(gender) {
      this.activeKid = gender;  // 클릭한 버튼 값으로 상태 변경
    },
  }
}
</script>

<style scoped>
/* 부모등록 title css  start ------------------------------ */

.addKid_boxfxp {
  height: 120px;
  line-height: 120px;
  margin-top: 40px;

}

.addKid_boxfxp .headTitle {
  color:var(--color1);
  font-weight: bold;
  font-size: 28px;
  text-align: center;
}

.addKid_boxe4z {
  width: 120px;
  height: 40px;
  margin: 0;
  margin-left: 10px;
  //padding: 0;
  //float: left;
  //margin-left: 40px;
  //line-height: 120px;
  //padding-bottom: 40px;

}

/* 부모등록 title css  end ------------------------------ */
/* 부모등록 input area css start ------------------------------ */

.addKid_boxli6 {
  position: relative;
}

.addKid_boxli6 .headTitle {
  width: 120px;
  position: absolute;
  top:20px;
  left:40px;

}

.must{
  border-radius: 50%;
  width: 8px;
  height: 8px;
  background-color:red;
}

.addKid_boxe4z .addKidBtn {
}

.addKid_boxe4z .title,
.addKid_boxli6 .title{
  width: 100px;
  margin-left: 20px;

}


.addKid_boxli6 {
  //margin-top: ;
  //width: 90vw;
}

.addKid_boxli6 .info1 {
  margin: 0 auto;
  padding-top: 20px;
  padding-bottom: 20px;
  overflow: hidden;
}

.addKid_boxli6 .info1 img {
  //padding:40px 0;
  border-radius: 10px;
  width: 60px;
  height: 60px;
  object-fit: contain;
}


.addKid_boxli6 .infoBox {
  padding: 10px 20px;
  border-radius: 10px;
  background-color: #FF6B0010;
  width: 90vw;
  height: 240px;
  overflow: hidden;
  margin-bottom: 40px;
}

.addKid_boxli6 .info2 {
  padding: 10px 0;
}

.addKid_boxli6 .info2 .category,
.addKid_boxli6 .info3 .category {
  //margin-right: 10px;
  width: 60px;
  font-size: 14px;
}

.addKid_boxli6 .info2 .msg {
  width: 60vw;
  padding: 2px 0 2px 10px;
  //margin-left: 90px;
  font-size: 14px;
}

.addKid_boxli6 .nickName,
.addKid_boxli6 .birth {
  border:1px solid #ececec;
  border-radius: 5px;
  width: 60vw;
  height: 32px;
  color:#6c6c6c;
  padding: 0 10px;
}

.addKid_boxli6 .btnTypeMain {
  //position: fixed;
  //bottom:20px;
}

/* 부모등록 input area css end ------------------------------ */

/* 자녀등록 title area css start   ------------------------------ */
.addKid_boxe5z {
  //width: 90vw;
  display: flex;
  justify-content: space-between;
  position: relative;
  margin-bottom: 10px;
  width: 90vw;
  padding: 0 10px;
}

.addKid_boxe5z .left {
  width: 120px;
  height: 40px;
  margin: 0;

}

.addKid_boxe5z .addKidBtn{
  position: absolute;
  right:0;
}


/* 자녀등록 title area css end   ------------------------------ */
/* 자녀등록 input area css start   ------------------------------ */

.addkid_box1od {

}

.addkid_box1od .kidsInfo {
  padding-top: 10px;
  padding-left: 20px;
  border-radius: 5px;
  width: 90vw;
  height: 100px;
  background-color: #ececec41;
  margin-bottom: 10px;
  position: relative;

}

.addkid_box1od .kidsInfo:last-child {
  margin-bottom: 40px;

}


.addkid_box1od .kidsInfo .element {
  margin-bottom: 10px;
  overflow: hidden;
  //position: absolute;
  //top:10px;
}


.addkid_box1od .kidsInfo .element .left{
  margin-right: 10px;
}

.addkid_box1od .kidsInfo i {
  position: absolute;
  top:10px;
  right:14px;
  font-size: 18px;
}

.addkid_box1od .category {
  width: 60px;
  font-size: 14px;

}


.addkid_box1od .nickName {
  width: 160px;
  height: 32px;
  font-size: 12px;
}

.addkid_box1od .birth {
  width: 160px;
  height: 32px;
  font-size: 14px;
}

.addkid_box1od .kidsInfo .boy {
  margin-right: 10px;
}


.addkid_box1od .kidsInfo .boy.active,
.addkid_box1od .kidsInfo .girl.active {
    border:1px solid var(--color1-1);
    background-color: var(--color1-1);
    color:#000;
}

/* 자녀등록 input area css end   ------------------------------ */

</style>