document.getElementById('more-info-btn').addEventListener('click', function() {
    var moreInfo = document.getElementById('more-info');
    if (moreInfo.classList.contains('hidden')) {
        moreInfo.classList.remove('hidden');
        moreInfo.classList.add('show');  // Thêm lớp "show" để hiển thị
        this.innerText = 'Hide';
    } else {
        moreInfo.classList.add('hidden');
        moreInfo.classList.remove('show');  // Loại bỏ lớp "show" khi ẩn
        this.innerText = 'More';
    }
});
