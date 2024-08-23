const pageApp = {
  name: 'pageApp',
  template: `<div class="page flex-center">
    <div :class="['prev page-btn flex-center', {active: page > 1}]">
        <img src="./img/arrow3.png" alt="">
    </div>
    <div class="pager">
       <span class="now">{{page}}</span>
       <span class="split">/</span>
       <span class="last">{{last}}</span>
    </div>
    <div :class="['next page-btn flex-center', {active: page < last}]">
        <img src="./img/arrow3.png" alt="">
    </div>
  </div>`,
  props: ['page', 'last'],
  setup(props, emits) {

  }
}
