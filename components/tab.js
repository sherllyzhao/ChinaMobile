const tabApp = {
  name: 'tabApp',
  template: `<div class="tab-wrap">
    <div class="container flex-align-stretch">
      <div v-for="(item, index) in list" :key="index" :class="[{active: active === index}, 'tab-item flex-center']" :style="{background: active === index ? item.bgColor: ''}"  @click="changeTab(index)">
        <img :src="item.activeIcon" v-if="active === index">
        <img :src="item.normalIcon" v-else>
        <span>{{ item.title }}</span>
      </div>
    </div>
  </div>`,
  props: ['list', 'active'],
  methods: {
    changeTab(index) {
      this.$emit('change', index)
    }
  },
  watch: {
    active: {
      handler(){
        console.log(this.active)
      },
      immediate: true
    }

  }
}