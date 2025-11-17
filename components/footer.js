const footerApp = {
  name: 'footerApp',
  template: `<footer class="flex-column">
    <div class="info flex-space-between flex-align-stretch container">
        <div class="left">
            <img :src="logo" alt="" class="logo">
            
            <div class="footer-concat">
                <div v-for="(item, index) in addressInfo" :key="index">
                    {{item.title}}：{{item.intro}}
                </div>
                <div>合规举报途径：xxgzongjingli@chinamobile.com</div>
            </div>
        </div>
        
        <div class="right flex-space-between">
            <div v-for="item in navs" :key="item.id" class="nav">
                <h2><a :href="'.' + item.link">{{item.title}}</a></h2>
                
                <div class="second">
                    <div v-for="item in item.children" :key="item.id">
                        <a :href="'.' + item.link">{{item.title}}</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="copyright" v-if="copyright" v-html="copyright"></div>
  </footer>`,
  setup(){
    // 获取logo
    const logo = Vue.ref('');
    const getLogo = () => {
      requestData('image', {data_type: 'list', page: 1, limit: 1, id: '66c6e414c82483255404f9a5'}, (res) => {
        res[0] && (logo.value = res[0].bg_img);
      })
    }
    getLogo();

    // 公司信息
    const addressInfo = Vue.ref([]);
    const getCompanyAddress = () => {
      requestData('text', {data_type: 'list', page: 1, limit: -1, category_id: '66c5ba222f12b068bf4c0156'}, res => {
        addressInfo.value = res;
      })
    }
    getCompanyAddress();

    // 导航
    const navs = Vue.ref([]);
    const getNavList = () => {
      requestData('navigation', {
        data_type: 'list',
        page: 1,
        limit: -1,
        sort: 'sortAsc',
      }, (res) => {
        navs.value = res.reduce((acc, cur) => {;
          if(!('children' in cur)){
            cur.children = [];
          }
          if(!('children' in acc)){
            acc.children = [];
          }
          if (cur.pid === '0') {
            acc.push(cur);
          }else{
            acc.find(item => item.id === cur.pid) && acc.find(item => item.id === cur.pid).children.push(cur);
          }
          return acc;
        }, []).filter(item => item.title !== '首页');
      })
    }
    getNavList();

    // 版权
    const copyright = Vue.ref('');
    const getCopyright = () => {
      requestData('text', {data_type: 'list', page: 1, limit: 1, id: '66c6ec10b9ec042d020cdb92'}, (res) => {
        res[0] && (copyright.value = res[0].intro);
      })
    }
    getCopyright();

    return {
      logo,
      addressInfo,
      navs,
      copyright
    }
  }
}
