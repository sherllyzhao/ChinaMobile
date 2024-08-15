let navApp = {
  name: "navApp",
  template: `<nav>
    <img src="img/logo.png" alt="中国移动" />

    <ul>
      <li class="active"><a href="index.html">首页</a></li>
      <li><a href="about.html">关于我们</a></li>
      <li><a href="news.html">公司动态</a></li>
      <li><a href="product.html">主营业务</a></li>
      <li><a href="contact.html">联系我们</a></li>
    </ul>
  </nav>`,
  setup(){
    Vue.nextTick(() => {
      // 监听页面滚动，超过100px时加bg-blue类名
      window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
          document.querySelector('nav').classList.add('bg-blue')
        } else {
          document.querySelector('nav').classList.remove('bg-blue')
        }
      })
    })
  }
};
