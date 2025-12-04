// 平滑滚动到系列详情区域（考虑顶部导航高度）
document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll-to");
    if (!target) return;
    const el = document.querySelector(target);
    if (el) {
      const header = document.querySelector(".site-header");
      const headerHeight = header ? header.offsetHeight : 0;
      const top =
        el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// 荣誉与资质 tab 切换
const honorTabs = document.querySelectorAll(".honor-tab");
const honorPanels = document.querySelectorAll(".honor-panel");

honorTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-target");
    if (!target) return;

    honorTabs.forEach((t) => t.classList.remove("active"));
    honorPanels.forEach((panel) => panel.classList.remove("active"));

    tab.classList.add("active");
    const panel = document.getElementById(target);
    if (panel) {
      panel.classList.add("active");
    }
  });
});

// 产品咨询弹窗
const modal = document.getElementById("contact-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalBody = document.getElementById("modal-body");

const contacts = {
  diamond: {
    title: "金刚石系列产品咨询",
    name: "蒋凯华",
    phone: "+86-18357116398",
    email: "khjiang@yinhulaser.com",
    wechat: "marksjiang",
  },
  ceramic: {
    title: "陶瓷系列产品咨询",
    name: "蒋立佳",
    phone: "+86-18110957491",
    email: "ljjiang@yinhulaser.com",
    wechat: "jianglijia2009",
  },
  glass: {
    title: "玻璃系列产品咨询",
    name: "蒋羽",
    phone: "+86-18858129033",
    email: "jiangyu@tusenlaser.com",
    wechat: "jianglijia2009",
  },
};

document.querySelectorAll("[data-contact]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-contact");
    const info = key ? contacts[key] : null;
    if (!info || !modal || !modalBody) return;

    const titleEl = document.getElementById("modal-title");
    if (titleEl) {
      titleEl.textContent = info.title;
    }

    modalBody.innerHTML = `
      <p><strong>姓名：</strong>${info.name}</p>
      <p><strong>电话：</strong>${info.phone}</p>
      <p><strong>邮箱：</strong>${info.email}</p>
      <p><strong>微信：</strong>${info.wechat}</p>
    `;

    modal.classList.add("active");
  });
});

if (modalCloseBtn && modal) {
  modalCloseBtn.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });
}

// 图片点击放大预览
const imageModal = document.getElementById("image-modal");
const imageModalImg = document.getElementById("image-modal-img");

if (imageModal && imageModalImg) {
  document.querySelectorAll("img:not(#image-modal-img)").forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      imageModalImg.src = img.src;
      imageModalImg.alt = img.alt || "";
      imageModal.classList.add("active");
    });
  });

  imageModal.addEventListener("click", (e) => {
    if (e.target === imageModal || e.target === imageModalImg) {
      imageModal.classList.remove("active");
    }
  });
}


