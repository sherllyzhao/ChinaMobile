const pageApp = {
  name: 'pageApp',
  template: `<div class="page flex-center">
    <div :class="['prev page-btn flex-center', {active: page > 1}]" @click="prev">
        <img src="./img/arrow3.png" alt="">
    </div>
    <div class="pager">
       <span class="now">{{page}}</span>
       <span class="split">/</span>
       <span class="last">{{last}}</span>
    </div>
    <div :class="['next page-btn flex-center', {active: page < last}]" @click="next">
        <img src="./img/arrow3.png" alt="">
    </div>
  </div>`,
  props: ['page', 'last'],
  emits: ['update:page'],
  setup(props, {emit}) {
    const cPage = Vue.computed({
      get: () => props.page,
      set: (val) => {
        emit('update:page', val)
      }
    })

    const prev = () => {
      if (cPage.value > 1) {
        cPage.value--
      }
    }
    const next = () => {
      if (cPage.value < props.last) {
        cPage.value++
      }
    }

    return {
      cPage,
      prev,
      next
    }
  }
}
