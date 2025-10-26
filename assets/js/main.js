document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("toggle-sidebar");
    const menuContainer = document.getElementById("menu");
    const mainContent = document.getElementById("main-content");

    // 切换侧边栏
    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
        document.body.classList.toggle("sidebar-collapsed");
    });

    // 加载 sidebar.json
    fetch("assets/data/sidebar.json")
        .then(res => res.json())
        .then(data => {
            menuContainer.innerHTML = ""; // 清空菜单
            let defaultLi = null; // 保存默认选中项
            for (const category in data) {
                const section = document.createElement("div");
                section.className = "menu-section";

                const title = document.createElement("h3");
                title.textContent = category;
                section.appendChild(title);

                const ul = document.createElement("ul");
                for (const item in data[category]) {
                    const li = document.createElement("li");
                    li.textContent = item;
                    li.dataset.path = data[category][item];
                    li.addEventListener("click", () => loadContent(li.dataset.path, li));
                    ul.appendChild(li);
                    if (!defaultLi && item === "门训理念") {
                        defaultLi = li;
                    }
                }

                section.appendChild(ul);
                menuContainer.appendChild(section);
            }
            if (defaultLi) {
                loadContent(defaultLi.dataset.path, defaultLi);
            }
        });

    // 动态加载右侧内容
    function loadContent(path, li) {
        // 高亮当前选项
        document.querySelectorAll("#menu li").forEach(el => el.classList.remove("active"));
        li.classList.add("active");

        mainContent.innerHTML = "<p style='padding:20px;'>加载中...</p>";

        fetch(path)
            .then(res => res.text())
            .then(html => {
                mainContent.innerHTML = html;
            })
            .catch(err => {
                mainContent.innerHTML = `<p style="color:red;padding:20px;">加载失败：${err}</p>`;
            });
    }
});