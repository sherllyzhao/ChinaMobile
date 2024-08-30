const bannerApp = {
  name: 'bannerApp',
  template: `<div class="swiper banner">
      <div class="swiper-wrapper">
          <div v-for="(item, index) in bannerList" :key="index" class="swiper-slide">
              <img :src="item.bg_img" class="pc" alt="">
              <img :src="item.mpic || item.bg_img" class="mobile" alt="">

              <div class="banner-text container" v-if="item.showTitle && (item.title || item.intro)">
                  <div class="banner-title ani" data-animation="fadeInDown" v-if="item.title">{{ item.title }}</div>
                  <div class="banner-desc ani animate__delay-1s" data-animation="fadeInDown" v-if="item.intro">{{ item.intro }}</div>
              </div>
          </div>
      </div>
      <div class="swiper-pagination"></div>
  </div>`,
  props: ['cate'],
  setup(props){
    /* banner */
    const bannerList = Vue.ref([]);
    const getBannerList = () => {
      requestData('carousel', {
        data_type: 'list',
        page: 1,
        limit: -1,
        category_id: props.cate,
      }, res => {
        bannerList.value = res;
        Vue.nextTick(() => {
          let swiper = new Swiper(".banner", {
            pagination: {
              el: ".swiper-pagination",
              autoplay: {
                delay: 3000,
                disableOnInteraction: false,
              },
            },
          });
        })
      })
    };
    getBannerList();
    /* banner */

    return { bannerList }
  }
}
