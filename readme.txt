


육아지도 json 파일 예제??? 


 data = [
        { "사업장명": "키즈가든", 
         }
 ]; 


api 명세 : map/getCorpList, 

  data = [

        {   
            "id": "1",
            "coId": "FA250900001",
            "mainImg": "test.jpg",    
            "categoryCd": "CT01",
            "categoryNm": "키즈카페",
            "corpNm": "키즈가든",
            "shortDesc": "어린이들을 위한 최고의 놀이공간",
            "addr: "서울특별시 강남구 테헤란로 123",
            "store_region": "서울특별시",
            "store_city": "강남구",
            "store_district": "테헤란로", 
            "postNo": "06234",
            "oddr": "1층",
            "tel": "02-1234-5678",
            "tel2": "02-1234-5678",            
            "fax": "02-1234-5678",
            "mobile": "010-1234-5678",
            "virtualNumber": "0505-1234-5678",
            "homepage": "www.kidsgarden.co.kr",             
            "opentime": "09:00",
            "endtime": "18:00",
            "restday": "매주 월요일",
            "lat": "37.123456",
            "lng": "127.123456"
            "targetAge": "24개월 이상",
            "fee": "어린이 20,000원 (2시간), 보호자 5,000원",
            "menuList": [
                        {"menu_id": "1", "menuImgNm": "menuimg1.jpg", "menuNm": "짜장면", "price": "20000"}, 
                        {"menu_id": "2", "menuImgNm": "menuimg2.jpg", "menuNm": "짬뽕", "price": "25000"},
                        {"menu_id": "3", "menuImgNm": "menuimg3.jpg", "menuNm": "볽음밥", "price": "25000"}
                    ],
            "thumbnailList":[
                            {"imgNm": "test1.jpg"}, 
                            {"imgNm": "test2.jpg"},
                            {"imgNm": "test3.jpg"},
                            {"imgNm": "test4.jpg"},
                            {"imgNm": "test5.jpg"}
                        ],
            "snsList": [
                        {"type": "instagram", "url": "www.instagram.com/kidsgarden"},
                        {"type": "facebook", "url": "www.facebook.com/kidsgarden"}
                    ],                        
            "tagList": ["#키즈카페", "#강남키즈카페", "#실내놀이터"],                    
            "menuList": [
                        {"menu_id": "1", "menuImgNm": "menuimg1.jpg", "menuNm": "짜장면", "price": "20000"}, 
                        {"menu_id": "2", "menuImgNm": "menuimg2.jpg", "menuNm": "짬뽕", "price": "25000"},
                        {"menu_id": "3", "menuImgNm": "menuimg3.jpg", "menuNm": "볽음밥", "price": "25000"}
                    ],
            "usetime": [   
                            {"mon": "08:00~18:00", "breaktime": "12:00~13:00"}, 
                            {"tue": "08:00~18:00", "breaktime": "12:00~13:00"}, 
                            {"wed": "08:00~18:00", "breaktime": "12:00~13:00"}, 
                            {"thu": "08:00~18:00", "breaktime": "12:00~13:00"}, 
                            {"fri": "08:00~18:00", "breaktime": "12:00~13:00"}, 
                            {"sat": "09:00~12:00"}, 
                            {"sun": "휴무"}],                            
                        ],        
            "amenityList": [   
                            {"amenityCd": "A001", "amenityNm": "주차장"}, 
                            {"amenityCd": "A002", "amenityNm": "아기의자"}, 
                            {"amenityCd": "A003", "amenityNm": "수유실"}, 
                            {"amenityCd": "A004", "amenityNm": "기저기교환대"},
                            {"amenityCd": "A005", "amenityNm": "유모차대여"}, 
                            {"amenityCd": "A006", "amenityNm": "놀이시설"},                             
                        ],
            "review3": [
                        {"userId": "sdfasf234rsdfwsedfs", 
                         "username": "김엄마", 
                         "rating": "5", 
                         "comment": "아이들이 너무 좋아해요!", 
                         "chgdate": "2023-09-15", 
                         "beingwithCd": "01",
                         "photo":"reImg1.jpg:", 
                         "pros":[{"code": "C0001", "name":"음식이 맛있어요"}, {"code": "C0002", "name":"재료가 신선해요"} ]
                         },
                        {"userId": "2sdfasf234rsdfwsedfs", 
                         "username": "박아빠", 
                         "rating": "4", 
                         "comment": "시설이 깨끗하고 좋아요.", 
                         "chgdate": "2023-09-16", 
                         "beingwithCd": "02",
                         "photo":"reImg2.jpg:", 
                         "pros":[{"code": "C0003", "name":"시설이 넓어요"}, {"code": "C0004", "name":"안전해요"} ]
                         },
                         {"userId": "3sdfasf234rsdfwsedfs", 
                          "username": "이맘", 
                          "rating": "5", 
                          "comment": "친절한 직원들 덕분에 편안했어요.", 
                          "chgdate": "2023-09-17", 
                          "beingwithCd": "03",
                          "photo":"reImg3.jpg:", 
                          "pros":[{"code": "C0005", "name":"직원들이 친절해요"}, {"code": "C0006", "name":"청결해요"} ]}
                    ],
            "reviewCount": "256",
            "avgRating": "4.5" 
         }, 
         {....}
 ] 