// 示例数据 - 实际应用中应该从NSFC数据库API获取
const sampleProjects = [
    {
        id: "62103001",
        name: "基于深度学习的医学影像智能诊断关键技术研究",
        applicant: "张伟",
        institution: "清华大学",
        year: "2021",
        status: "approved",
        fundingAmount: "30万元",
        duration: "2022-01至2024-12",
        abstract: "本项目旨在研究基于深度学习的医学影像智能诊断关键技术。通过构建大规模医学影像数据集，设计高效的深度神经网络模型，实现对常见疾病的自动检测和分类。项目将重点解决小样本学习、模型可解释性等关键问题，为临床诊断提供智能辅助工具。",
        keywords: ["深度学习", "医学影像", "智能诊断", "神经网络"]
    },
    {
        id: "61803002",
        name: "量子计算在密码学中的应用研究",
        applicant: "李明",
        institution: "北京大学",
        year: "2018",
        status: "completed",
        fundingAmount: "25万元",
        duration: "2019-01至2022-12",
        abstract: "本项目研究量子计算对现代密码学体系的影响及应对策略。通过分析量子算法对经典密码算法的威胁，设计抗量子攻击的新型密码算法。项目在量子密钥分发协议优化、后量子密码算法设计等方面取得了重要进展，为信息安全领域提供了新的解决方案。",
        keywords: ["量子计算", "密码学", "信息安全", "量子算法"]
    },
    {
        id: "61903003",
        name: "大规模图数据的分布式计算与分析",
        applicant: "王芳",
        institution: "复旦大学",
        year: "2019",
        status: "approved",
        fundingAmount: "35万元",
        duration: "2020-01至2023-12",
        abstract: "本项目针对大规模图数据处理的挑战，研究高效的分布式图计算框架和算法。通过优化数据分区策略、改进消息传递机制、设计增量计算方法，提高图计算的效率和可扩展性。研究成果可应用于社交网络分析、推荐系统、知识图谱等领域。",
        keywords: ["图数据", "分布式计算", "大数据", "图算法"]
    },
    {
        id: "62003004",
        name: "自然语言处理中的知识图谱构建技术",
        applicant: "陈杰",
        institution: "浙江大学",
        year: "2020",
        status: "approved",
        fundingAmount: "28万元",
        duration: "2021-01至2024-12",
        abstract: "本项目研究从非结构化文本中自动构建知识图谱的关键技术。包括实体识别、关系抽取、知识融合等核心任务。通过引入预训练语言模型和图神经网络，提高知识抽取的准确性和覆盖度。研究成果将应用于智能问答、语义搜索等实际场景。",
        keywords: ["自然语言处理", "知识图谱", "实体识别", "关系抽取"]
    },
    {
        id: "61703005",
        name: "区块链技术在供应链金融中的应用",
        applicant: "刘强",
        institution: "上海交通大学",
        year: "2017",
        status: "completed",
        fundingAmount: "32万元",
        duration: "2018-01至2021-12",
        abstract: "本项目研究区块链技术在供应链金融领域的创新应用。设计了基于智能合约的供应链金融平台，实现了交易信息的透明化和自动化。通过引入联盟链机制和隐私保护技术，在保证数据安全的同时提高了业务处理效率，为中小企业融资提供了新的解决方案。",
        keywords: ["区块链", "供应链金融", "智能合约", "金融科技"]
    },
    {
        id: "62203006",
        name: "智能机器人视觉导航与路径规划",
        applicant: "赵敏",
        institution: "哈尔滨工业大学",
        year: "2022",
        status: "approved",
        fundingAmount: "40万元",
        duration: "2023-01至2026-12",
        abstract: "本项目研究智能机器人在复杂环境中的视觉导航和路径规划技术。通过融合视觉传感器和惯性测量单元数据，实现机器人的精确定位和环境建模。采用深度强化学习方法，使机器人能够自主学习最优导航策略。研究成果可应用于服务机器人、工业机器人等领域。",
        keywords: ["机器人", "视觉导航", "路径规划", "强化学习"]
    },
    {
        id: "61803007",
        name: "云计算环境下的资源调度优化",
        applicant: "孙丽",
        institution: "中国科学技术大学",
        year: "2018",
        status: "completed",
        fundingAmount: "26万元",
        duration: "2019-01至2022-12",
        abstract: "本项目研究云计算环境下的资源调度优化问题。针对虚拟机部署、任务调度、能耗优化等关键问题，设计了多目标优化算法。通过预测工作负载变化，实现了动态资源分配和自适应调度。研究成果显著提高了云计算平台的资源利用率和服务质量。",
        keywords: ["云计算", "资源调度", "优化算法", "虚拟化"]
    },
    {
        id: "62103008",
        name: "边缘计算在物联网中的应用研究",
        applicant: "周伟",
        institution: "南京大学",
        year: "2021",
        status: "approved",
        fundingAmount: "33万元",
        duration: "2022-01至2025-12",
        abstract: "本项目研究边缘计算技术在物联网场景中的应用。通过将计算能力下沉到网络边缘，降低数据传输延迟，提高系统响应速度。重点研究边缘节点的任务卸载策略、边缘智能算法设计等关键技术。研究成果可应用于智能家居、智慧城市、工业互联网等领域。",
        keywords: ["边缘计算", "物联网", "任务卸载", "智能算法"]
    }
];

// 搜索项目
function searchProjects() {
    const searchInput = document.getElementById('searchInput');
    const keyword = searchInput.value.trim().toLowerCase();
    const approvedFilter = document.getElementById('approvedFilter').checked;
    const completedFilter = document.getElementById('completedFilter').checked;
    const resultsDiv = document.getElementById('results');
    const loadingDiv = document.getElementById('loading');

    // 显示加载状态
    loadingDiv.style.display = 'block';
    resultsDiv.innerHTML = '';

    // 模拟异步搜索
    setTimeout(() => {
        loadingDiv.style.display = 'none';

        if (!keyword) {
            resultsDiv.innerHTML = '<div class="no-results"><p>请输入关键词搜索项目</p></div>';
            return;
        }

        // 过滤项目
        let filteredProjects = sampleProjects.filter(project => {
            // 检查状态过滤
            if (!approvedFilter && project.status === 'approved') return false;
            if (!completedFilter && project.status === 'completed') return false;

            // 检查关键词匹配
            const matchesKeyword = 
                project.name.toLowerCase().includes(keyword) ||
                project.applicant.toLowerCase().includes(keyword) ||
                project.institution.toLowerCase().includes(keyword) ||
                project.abstract.toLowerCase().includes(keyword) ||
                project.keywords.some(k => k.toLowerCase().includes(keyword));

            return matchesKeyword;
        });

        if (filteredProjects.length === 0) {
            resultsDiv.innerHTML = '<div class="no-results"><p>未找到匹配的项目，请尝试其他关键词</p></div>';
            return;
        }

        // 显示结果数量
        let html = `<div class="results-count">找到 ${filteredProjects.length} 个相关项目</div>`;

        // 显示项目列表
        filteredProjects.forEach(project => {
            const statusClass = project.status === 'approved' ? 'status-approved' : 'status-completed';
            const statusText = project.status === 'approved' ? '批准项目' : '结项项目';

            html += `
                <div class="project-card">
                    <div class="project-header">
                        <div class="project-title">${project.name}</div>
                        <span class="project-status ${statusClass}">${statusText}</span>
                    </div>
                    <div class="project-info">
                        <div class="info-item">
                            <span class="info-label">项目编号:</span>
                            <span class="info-value">${project.id}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">申请年份:</span>
                            <span class="info-value">${project.year}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">申请人:</span>
                            <span class="info-value">${project.applicant}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">申请单位:</span>
                            <span class="info-value">${project.institution}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">资助金额:</span>
                            <span class="info-value">${project.fundingAmount}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">项目周期:</span>
                            <span class="info-value">${project.duration}</span>
                        </div>
                    </div>
                    <div class="project-abstract">
                        <div class="abstract-label">项目摘要:</div>
                        <div class="abstract-content">${project.abstract}</div>
                    </div>
                </div>
            `;
        });

        resultsDiv.innerHTML = html;
    }, 500); // 模拟网络延迟
}

// 支持回车键搜索
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchProjects();
        }
    });
});
