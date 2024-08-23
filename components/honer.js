const honerApp = {
  name: 'honerApp',
  template: `<div class="honer">
      <ul class="clearfix">
          <li v-for="(item, index) in list" :key="index">
              <div class="value">
                  <span>{{ item.intro }}</span>
                  <sup>{{ item.danwei }}</sup>
              </div>

              <div class="name">{{ item.title }}</div>
          </li>
      </ul>
  </div>`,
  props: ['list'],
}
