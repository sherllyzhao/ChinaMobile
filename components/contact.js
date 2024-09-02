const contactApp = {
  name: 'contactApp',
  template: `<!-- 联系我们 -->
	<div class="contact hidden">
		<div class="container">
			<hgroup class="title ani" data-animation="bounceInDown">
				<h3>contact</h3>
				<h2>联系我们</h2>
			</hgroup>

			<div class="flex-align-stretch map ani animate__delay-1s" data-animation="fadeInUp">
				<div id="container"></div>
				<div class="info flex-column flex-space-around" :style="bgStyle">
					<div v-for="(item, index) in addressInfo" :key="index" class="info-item">
						<div class="info-title flex-align-center">
							<img :src="item.bg_img" alt="">
							<span>{{item.title}}</span>
						</div>
						<div class="info-desc">{{item.intro}}</div>
					</div>
				</div>
			</div>
		</div>
	</div>`,
  setup() {
    /* 联系我们 */
    // 获取公司信息
    const addressBg = Vue.ref('');
    const getAddressBg = () => {
      requestData('image', {id: '66c84c64ceb5fc71657efd9f'}, res => {
        res.total && (addressBg.value = res.data[0].bg_img);
      })
    }
    getAddressBg();

    const addressInfo = Vue.ref([]);
    const getCompanyAddress = () => {
      requestData('text', {data_type: 'list', page: 1, limit: -1, category_id: '66c5ba222f12b068bf4c0156'}, res => {
        const address = res.find(v => v.id === '66c5bd6f6d1d056eb13e7a62');
        addressInfo.value = res;
        if (address) {
          if (address.category && address.category[0]) {
            if (address.address) {
              AMapLoader.load({
                key: "d4a544cbce82ad6bf23c00f0dace1546", //申请好的Web端开发者key，调用 load 时必填
                version: "2.0", //指定要加载的 JS API 的版本，缺省时默认为 1.4.15
              })
                  .then((AMap) => {
                    //JS API 加载完成后获取AMap对象
                    const positionList = address.address.split(',').map(v => Number(v));
                    const position = new AMap.LngLat(positionList[0], positionList[1]); //Marker 经纬度
                    const map = new AMap.Map("container", {
                      viewMode: '2D', //默认使用 2D 模式
                      zoom: 11, //地图级别
                      center: address.address.split(','), //地图中心点
                    });
                    const marker = new AMap.Marker({
                      position: position,
                      offset: new AMap.Pixel(0, 0), //以 icon 的 [center bottom] 为原点
                    });
                    map.add(marker);

                    //信息窗体的内容
                    //创建 infoWindow 实例
                    var infoWindow = new AMap.InfoWindow({
                      content: '<div>' + address.intro + '</div>', //传入字符串拼接的 DOM 元素
                      anchor: "top-center",
                    });

                    //打开信息窗体
                    infoWindow.open(map, position); //map 为当前地图的实例，map.getCenter() 用于获取地图中心点坐标。
                  })
                  .catch((e) => {
                    console.error(e); //加载错误提示
                  });
            }

          }
        }
      })
    }
    Vue.onMounted(() => {
      getCompanyAddress();
    })
    const bgStyle = Vue.computed(() => {
      return {
        backgroundImage: `url(${addressBg.value})`,
      }
    })
    /* 联系我们 */

    return {
      bgStyle,
      addressInfo,
    }
  }
}
