<template>
  <div class="place_boxarv">
    <div class="thumBox">
      <div class="keywordBox flexType2">
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
        <div class="tagBox flexType2">
          <i class="fa-solid fa-camera mr10"></i>
          <p class="tag">사진맛집</p>
        </div>
      </div>
    </div>
    <div class="placeName flexType3">
      <p class="name">이탈리아 레스토랑</p>
      <div class="right">
        <button type="button" class="btnType3" @click="go_placeDetail();">자세히보기</button>
      </div>
    </div>
    <div class="reviewBox flexType2">
      <div class="starBox flexType2 mr10">
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-regular fa-star"></i>
        <i class="fa-regular fa-star"></i>
      </div>
      <p class="starRate">3.0</p>
      <p class="rCount">(800 reviews)</p>
      <i class="fa-solid fa-location-dot loca"></i>
      <p class="distance">1.5km</p>
    </div>
    <div class="runTimeBox flexType3">
      <div class="left flexType2">
        <p class="title">운영 시간</p>
        <p class="runTime">10:00 ~ 20:00</p>
      </div>

    </div>


  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>


.place_boxarv {
  width: 90vw;
  height: 280px;
  position: relative;
}

/*thumnail 영역*/
.place_boxarv .thumBox {
  margin: 0 auto;
  margin-top: 10px;
  margin-bottom: 10px;

  border-radius: 10px;
  background-color: #ececec;
  box-shadow: 2px 2px 4px #ccc;
  width: 86vw;
  height: 160px;
  /*/position: absolute;
  //top:10px;
  //left:50%;
  //transform: translateX(-50%); */
  overflow: hidden;


}

/*thumnail 내 태그 영역 설정 영역*/
.place_boxarv .keywordBox {
  margin-top: 10px;
  margin-left: 10px;
  height: 30px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

}


/*thumnail 내 태그 border */
.place_boxarv .tagBox {
  background-color: #fff;
  box-shadow: 1px 1px 2px #00000021;
  border-radius: 20px;
  width: auto;
  padding: 0 10px;
  height: 26px;
  line-height: 26px;
  margin-right: 10px;

}

/*thumnail 내 태그 */
.place_boxarv .tagBox .tag{
  font-size: 14px;
}

.place_boxarv .tagBox i {
  color:var(--color1);
  font-size: 14px;
}

/*thumnail 하단 장소명 영역*/
.place_boxarv .placeName {
  width: 90vw;
  height: 32px;
  line-height: 32px;
  padding-left: 20px;


}

.place_boxarv .placeName .name{
  font-weight: 500;
  font-size: 18px;

}

/*thumnail 하단 별점,리뷰 영역 start*/

.place_boxarv .reviewBox {
  width: 90vw;
  height: 24px;
  line-height: 24px;
  padding-left: 20px;

}

.place_boxarv .reviewBox i,
.place_boxarv .starBox i{
  color: var(--color1);
  font-size: 12px;

}


.place_boxarv .reviewBox .loca {
  margin-right: 10px;
}

.place_boxarv .reviewBox .starRate,
.place_boxarv .reviewBox .rCount,
.place_boxarv .reviewBox .distance {
  font-size: 12px;
  margin-right: 10px;
}


.place_boxarv .reviewBox .rCount {
  margin-right: 20px;
}

/*thumnail 하단 운영시간,더보기 영역 start*/

.place_boxarv .runTimeBox {
  padding-left: 20px;
  width: 90vw;
  height: 32px;
  line-height: 32px;
}

.place_boxarv .runTimeBox .title {
  margin-right: 20px;
  width: 80px;
  /*//font-size: 14px; */
  color:#5c5c5c;
  line-height: 32px;
}

.place_boxarv .runTimeBox .runTime {
  /*font-size: 14px;*/
  line-height: 32px;
}

.place_boxarv .placeName .btnType3 {
  margin-right: 20px;
  height: 28px;
  line-height: 28px;
  padding: 0 12px;
  /*font-size: 16px;*/
  border-radius: 20px;
  border:none;
  background-color: var(--color1-1);
  font-size: 14px;
}

</style>
