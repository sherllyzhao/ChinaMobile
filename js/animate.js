function addAnimate() {
  $(".ani").each((i, v) => {
    let animateName = $(v).data("animation");
    // 滚动条的垂直位置。
    let windowScrollTop = $(window).scrollTop();
    // 元素据文档顶端的距离
    let offsetTop = $(v).offset().top;
    // 窗口大小高度
    let documentHeight = $(window).height();
    // 自身高度
    let selfHeight = $(v).height();
    if (offsetTop - windowScrollTop < documentHeight) {
      $(v).addClass("animate__animated animate__" + animateName);
      if (selfHeight + offsetTop < windowScrollTop) {
        $(v).removeClass("animate__animated animate__" + animateName);
      }
    } else {
      $(v).removeClass("animate__animated animate__" + animateName);
    }
  });
}

function throttle(fn, delay) {
  let timer = null;
  return function() {
    let context = this;
    let args = arguments;
    if (!timer) {
      timer = setTimeout(function() {
        fn.apply(context, args);
        timer = null;
      }, delay);
    }
  }
}

$(window).on("scroll", throttle(addAnimate, 1000));

addAnimate();