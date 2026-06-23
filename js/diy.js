$(function(){
    $('#dowebok').fullpage({
        navigation: true,
        navigationPosition: 'left',
        navigationColor: ['#fff'],
        // 在每次加载/切换屏时，显示或隐藏固定的下一页按钮
        afterLoad: function(origin, destination, direction){
            try{
                var idx;
                // fullPage v3: destination.index
                if(destination && typeof destination.index === 'number'){
                    idx = destination.index;
                } else if(typeof destination === 'number'){
                    // older callback where destination is the numeric index (1-based)
                    idx = destination - 1;
                } else if(typeof index === 'number'){
                    idx = index - 1;
                } else {
                    idx = 0;
                }
                var total = $('#dowebok .section').length;
                var btn = document.querySelector('.tsb-enter-btn-fixed');
                if(btn){
                    if(idx >= 0 && idx < total - 1){
                        btn.style.display = 'block';
                        btn.classList.add('show');
                    } else {
                        btn.style.display = 'none';
                        btn.classList.remove('show');
                    }
                }
            }catch(e){}
        }
    });
});