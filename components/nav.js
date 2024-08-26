let navApp = {
  name: "navApp",
  template: `<nav :class="{'blue': showMobileNav}">
    <img v-show="logo" :src="logo" alt="中国移动" class="logo" />

    <ul class="nav-list pc">
      <li v-for="(item, index) in navs" :key="index" :class="{active: index === activeNav}" @click="toggleNav(index)">
        <a :href="'.' + item.link">{{item.title}}</a>
      </li>
    </ul>

    <div class="nav-list-wrap mobile">
      <div class="nav-list-button flex-column flex-center" @click="toggleMobileNav">
        <div class="nav-list-button-line"></div>
        <div class="nav-list-button-line"></div>
        <div class="nav-list-button-line"></div>
      </div>
      <ul :class="['nav-list blue', {'show-mobile-nav': showMobileNav}]">
        <li v-for="(item, index) in navs" :key="index" :class="{active: index === activeNav}" @click="toggleNav(index)">
          <a :href="'.' + item.link" class="flex-center">{{item.title}}</a>
        </li>
      </ul>
    </div>
  </nav>`,
  setup(){
    /* logo */
    const logo = Vue.ref('');
    const getLogo = () => {
      requestData('image', {data_type: 'list', page: 1, limit: 1, id: '66c5a3a40675e513ba78bd1a'}, (res) => {
        res[0] && (logo.value = res[0].bg_img);
      })
    }
    getLogo();
    /* logo */

    /* 导航 */
    // 获取当前路径
    const currentPath = Vue.ref(window.location.pathname);
    const routeMap = {
      news_detail: 'news',
    }
    const getPageName = () => {
      //  使用正则获取最后一个/后面，.html前面的字符串
      const reg = /\/([^\/]+)\.html/;
      const match = currentPath.value.match(reg);
      if (match) {
        return routeMap[match[1]] || match[1];
      }else{
        return 'index';
      }
    };
    const pageName = Vue.ref(getPageName());

    const navs = Vue.ref([]);
    const activeNav = Vue.computed(() => {
      return navs.value.findIndex(v => v.link.includes(pageName.value));
    })
    const getNavList = () => {
      requestData('navigation', {
        data_type: 'list',
        page: 1,
        limit: -1,
        sort: 'sortAsc',
      }, (res) => {
        navs.value = res.filter(v => ('' + v.pid) === '0');
      })
    }
    getNavList();
    /**
     * 切换导航
     * @param {Number} index
     */
    const toggleNav = (index) => {
      activeNav.value = index;
    }
    /* 导航 */

    Vue.nextTick(() => {
      // 监听页面滚动，超过100px时加bg-blue类名 导航变色
      window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
          document.querySelector('nav').classList.add('bg-blue')
        } else {
          document.querySelector('nav').classList.remove('bg-blue')
        }
      })
    });

    /* 移动端导航点击按钮显示导航 */
    const showMobileNav = Vue.ref(false);
    const toggleMobileNav = () => {
      showMobileNav.value = !showMobileNav.value
    }

    return {
      logo,
      navs,
      activeNav,
      toggleNav,
      showMobileNav,
      toggleMobileNav
    }
  }
};
