let navApp = {
  name: "navApp",
  template: `<nav>
    <img src="img/logo.png" alt="中国移动" />

    <ul>
      <li v-for="(item, index) in navs" :key="index" :class="{active: index === activeNav}" @click="toggleNav(index)">
        <a :href="'.' + item.link">{{item.title}}</a>
      </li>
    </ul>
  </nav>`,
  setup(){
    /* 导航 */
    const navs = Vue.ref([]);
    const activeNav = Vue.ref(0);
    const getNavList = () => {
      requestData('navigation', {
        data_type: 'list',
        page: 1,
        limit: -1,
        sort: 'sortAsc',
      }, (res) => {
        navs.value = res;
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
    })

    return {
      navs,
      activeNav,
      toggleNav
    }
  }
};
