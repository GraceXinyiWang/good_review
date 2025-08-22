// 好评文案模板库
const reviewTemplates = {
    '招牌烤鸭': [
        "{店铺}的{特色}真的太惊艳了！皮脆肉嫩，香气四溢，每一口都是满满的幸福感！强烈推荐给大家！",
        "第一次来{店铺}就被{特色}征服了！外酥内嫩，配上秘制酱料简直绝了！不愧是招牌菜品！",
        "{店铺}的{特色}绝对是北京最好吃的！鸭皮酥脆，肉质鲜嫩多汁，吃完还想再来！"
    ],
    '手工水饺': [
        "{店铺}的{特色}真的是妈妈的味道！皮薄馅大，汤汁鲜美，每一个都是现包的，超级新鲜！",
        "没想到{店铺}的{特色}这么好吃！馅料丰富，口感Q弹，蘸上特制醋汁，完美！",
        "{特色}是{店铺}的隐藏宝藏！手工现包，馅料新鲜，一口下去满满的幸福感！"
    ],
    '家常小炒': [
        "{店铺}的{特色}太地道了！火候掌握得恰到好处，色香味俱全，吃出了家的味道！",
        "{特色}在{店铺}吃出了惊喜！食材新鲜，调味适中，每一道菜都让人回味无穷！",
        "{店铺}的{特色}真的绝了！家常却不平凡，每一道菜都能感受到厨师的用心！"
    ],
    '传统面食': [
        "{店铺}的{特色}简直是面食爱好者的天堂！面条劲道，汤汁浓郁，每一口都是享受！",
        "{特色}在{店铺}做得太正宗了！手工制作，口感一流，配上秘制汤底，完美！",
        "{店铺}的{特色}让我找到了小时候的味道！传统工艺，匠心制作，强烈推荐！"
    ],
    '特色凉菜': [
        "{店铺}的{特色}清爽开胃！调味独特，口感丰富，是夏日餐桌上的必备佳品！",
        "{特色}在{店铺}做得太精致了！色香味俱全，清爽解腻，每一样都好吃！",
        "{店铺}的{特色}真的惊艳到我了！创意十足，味道惊艳，绝对的下饭神器！"
    ]
};

// 额外的好评修饰词
const positiveWords = [
    "绝对", "真的", "太", "超级", "特别", "非常", "相当", "极其", "无比", "真心"
];

const recommendWords = [
    "强烈推荐", "必须打卡", "不容错过", "值得一试", "五星推荐", "宝藏店铺", "隐藏美食"
];

// 初始化NFC功能
function initNFC() {
    // 检查浏览器是否支持NFC
    if ('NDEFReader' in window) {
        console.log('NFC支持已检测到');
        startNFCScan();
    } else {
        console.log('浏览器不支持NFC，使用模拟点击');
        // 为不支持NFC的浏览器提供模拟点击功能
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', function() {
                handleFeatureClick(this.dataset.feature);
            });
        });
    }
}

// 开始NFC扫描
async function startNFCScan() {
    try {
        const ndef = new NDEFReader();
        await ndef.scan();
        
        ndef.addEventListener('reading', ({ message, serialNumber }) => {
            console.log('NFC标签检测到:', serialNumber);
            showNFCModal();
            
            // 解析NFC数据
            const decoder = new TextDecoder();
            for (const record of message.records) {
                if (record.recordType === 'text') {
                    const text = decoder.decode(record.data);
                    console.log('NFC内容:', text);
                    handleNFCData(text);
                }
            }
        });
    } catch (error) {
        console.error('NFC扫描失败:', error);
    }
}

// 处理NFC数据
function handleNFCData(data) {
    setTimeout(() => {
        hideNFCModal();
        
        // 根据NFC数据决定打开哪个功能
        if (data.includes('review')) {
            openReviewGenerator();
        } else if (data.includes('video')) {
            generateVideo();
        } else if (data.includes('wifi')) {
            connectWiFi();
        } else if (data.includes('group')) {
            showGroupDeals();
        }
    }, 2000);
}

// 处理功能点击
function handleFeatureClick(feature) {
    switch(feature) {
        case 'review':
            openReviewGenerator();
            break;
        case 'video':
            generateVideo();
            break;
        case 'wifi':
            connectWiFi();
            break;
        case 'group':
            showGroupDeals();
            break;
    }
}

// 显示NFC检测模态框
function showNFCModal() {
    document.getElementById('nfcModal').style.display = 'flex';
}

// 隐藏NFC检测模态框
function hideNFCModal() {
    document.getElementById('nfcModal').style.display = 'none';
}

// 打开好评生成器
function openReviewGenerator() {
    document.getElementById('reviewGenerator').style.display = 'flex';
    generateReview(); // 自动生成一次好评
}

// 关闭好评生成器
function closeReviewGenerator() {
    document.getElementById('reviewGenerator').style.display = 'none';
}

// 生成好评
function generateReview() {
    const shopName = document.getElementById('shopName').value;
    const dishFeature = document.getElementById('dishFeature').value;
    
    // 获取对应菜品的模板
    const templates = reviewTemplates[dishFeature] || reviewTemplates['招牌烤鸭'];
    const template = templates[Math.floor(Math.random() * templates.length)];
    
    // 替换占位符
    let review = template
        .replace('{店铺}', shopName)
        .replace('{特色}', dishFeature);
    
    // 随机添加修饰词
    const randomPositive = positiveWords[Math.floor(Math.random() * positiveWords.length)];
    const randomRecommend = recommendWords[Math.floor(Math.random() * recommendWords.length)];
    
    // 添加emoji和推荐词
    const emojis = ['😋', '🤤', '👍', '⭐', '💯', '🔥'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    review = `${randomEmoji} ${review} ${randomRecommend}${randomEmoji}`;
    
    // 显示生成的评价
    document.getElementById('generatedReview').value = review;
}

// 复制评价
function copyReview() {
    const reviewText = document.getElementById('generatedReview').value;
    if (reviewText) {
        navigator.clipboard.writeText(reviewText).then(() => {
            showToast('评价已复制到剪贴板！');
        }).catch(err => {
            console.error('复制失败:', err);
            // 降级方案
            const textarea = document.getElementById('generatedReview');
            textarea.select();
            document.execCommand('copy');
            showToast('评价已复制到剪贴板！');
        });
    }
}

// 分享到平台
function shareToPlatform(platform) {
    const reviewText = document.getElementById('generatedReview').value;
    if (!reviewText) {
        showToast('请先生成评价');
        return;
    }
    
    // 根据不同平台跳转到对应的分享页面
    const shareUrls = {
        'dianping': 'https://www.dianping.com',
        'meituan': 'https://www.meituan.com',
        'douyin': 'https://www.douyin.com'
    };
    
    const url = shareUrls[platform] || shareUrls['dianping'];
    
    // 尝试使用Web Share API
    if (navigator.share) {
        navigator.share({
            title: '鑫百味家宴评价',
            text: reviewText,
            url: window.location.href
        }).catch(err => {
            console.log('分享取消:', err);
        });
    } else {
        // 降级到打开新窗口
        window.open(url, '_blank');
    }
}

// 生成视频功能（模拟）
function generateVideo() {
    showToast('正在生成探店视频...');
    setTimeout(() => {
        showToast('视频生成完成！可分享到抖音/小红书');
    }, 3000);
}

// 连接WiFi功能
function connectWiFi() {
    showToast('正在连接店内WiFi...');
    
    // 模拟WiFi连接
    setTimeout(() => {
        if (navigator.connection && navigator.connection.saveData !== undefined) {
            showToast('WiFi连接成功！畅享免费网络');
        } else {
            showToast('WiFi密码：XinBaiWei2024');
        }
    }, 2000);
}

// 显示团购优惠
function showGroupDeals() {
    showToast('正在加载优惠套餐...');
    // 滚动到优惠区域
    document.querySelector('.promotion-section').scrollIntoView({
        behavior: 'smooth'
    });
}

// 显示提示消息
function showToast(message) {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        z-index: 3000;
        font-size: 16px;
        max-width: 80%;
        text-align: center;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // 2秒后移除
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 2000);
}

// 评分星星交互
function initRatingStars() {
    const stars = document.querySelectorAll('.rating-stars i');
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
}

// 添加页面加载动画
function addLoadingAnimation() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 添加滚动效果
function addScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    });
    
    document.querySelectorAll('.promo-card').forEach(card => {
        observer.observe(card);
    });
}

// 键盘快捷键
function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeReviewGenerator();
            hideNFCModal();
        }
        
        if (e.ctrlKey && e.key === 'g') {
            e.preventDefault();
            openReviewGenerator();
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initNFC();
    initRatingStars();
    addLoadingAnimation();
    addScrollEffects();
    addKeyboardShortcuts();
    
    // 添加CSS动画关键帧
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// 处理浏览器返回按钮
window.addEventListener('popstate', (e) => {
    if (document.getElementById('reviewGenerator').style.display === 'flex') {
        e.preventDefault();
        closeReviewGenerator();
    }
});

// 模拟NFC标签数据（用于测试）
function simulateNFCTag(data) {
    console.log('模拟NFC标签:', data);
    handleNFCData(data);
}

// 导出函数供全局使用
window.pengpengApp = {
    openReviewGenerator,
    closeReviewGenerator,
    generateReview,
    copyReview,
    shareToPlatform,
    simulateNFCTag
};