import { useState } from 'react';
import './FAQ.css';

const faqData = [
    {
        id: 1,
        question: "平台有提供免費試用嗎？",
        answer: "是的，我們提供完整功能的 14 天免費試用期，無需綁定信用卡，讓您能充分評估是否符合團隊需求。"
    },
    {
        id: 2,
        question: "可以匯入我們現有的潛在客戶資料嗎？",
        answer: "當然可以！我們支援 CSV、Excel 格式的批次匯入，您也可以透過 API 與其他系統進行資料同步。"
    },
    {
        id: 3,
        question: "如果團隊後續擴編，付費方案怎麼計算？",
        answer: "我們的方案是按使用人數計算。當您新增團隊成員時，系統會自動按比例計算當期應補足的收費。"
    },
    {
        id: 4,
        question: "遇到操作問題有客服資源嗎？",
        answer: "所有的付費方案都包含 24/7 的線上文字客服支援，企業方案更提供專屬的客戶成功經理進行一對一協助。"
    },
    {
        id: 5,
        question: "資料安全與隱私如何保障？",
        answer: "我們採用業界標準的 256-bit 加密技術保護您的資料，且系統定期進行弱點掃描，符合最高規格的安全規範。"
    }
];

export default function FAQ() {
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id, e) => {
        e.preventDefault();
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="faq-section" id="faq">
            <div className="faq-container">
                <div className="faq-header">
                    <h2 className="faq-title">常見問題解答</h2>
                    <p className="faq-subtitle">在這裡找到有關 SalesPilot 的所有疑問與解答。</p>
                </div>
                <div className="faq-list">
                    {faqData.map((item) => (
                        <details
                            key={item.id}
                            className={`faq-item ${openId === item.id ? 'is-open' : ''}`}
                            open={openId === item.id}
                            onClick={(e) => handleToggle(item.id, e)}
                            data-testid={`faq-item-${item.id}`}
                        >
                            <summary className="faq-question">
                                {item.question}
                                <span className="faq-icon" aria-hidden="true" data-testid={`faq-icon-${item.id}`}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </summary>
                            <div className="faq-answer">
                                <p>{item.answer}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
