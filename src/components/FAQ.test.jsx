import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FAQ from './FAQ';
import '@testing-library/jest-dom';

describe('FAQ Component', () => {
    it('renders all FAQ questions', () => {
        render(<FAQ />);
        expect(screen.getByText('平台有提供免費試用嗎？')).toBeInTheDocument();
        expect(screen.getByText('可以匯入我們現有的潛在客戶資料嗎？')).toBeInTheDocument();
        expect(screen.getByText('如果團隊後續擴編，付費方案怎麼計算？')).toBeInTheDocument();
        expect(screen.getByText('遇到操作問題有客服資源嗎？')).toBeInTheDocument();
        expect(screen.getByText('資料安全與隱私如何保障？')).toBeInTheDocument();
    });

    it('keeps only one accordion open at a time', () => {
        render(<FAQ />);

        const question1 = screen.getByText('平台有提供免費試用嗎？');
        const question2 = screen.getByText('可以匯入我們現有的潛在客戶資料嗎？');

        // Initially none are open since openId is null
        const item1 = screen.getByTestId('faq-item-1');
        const item2 = screen.getByTestId('faq-item-2');

        expect(item1.getAttribute('open')).toBeNull();
        expect(item2.getAttribute('open')).toBeNull();

        // Click first question
        fireEvent.click(question1);
        expect(item1.getAttribute('open')).toBe(""); // In DOM, boolean attr open is present
        expect(item2.getAttribute('open')).toBeNull();

        // Click second question
        fireEvent.click(question2);
        expect(item1.getAttribute('open')).toBeNull();
        expect(item2.getAttribute('open')).toBe("");
    });

    it('closes accordion if clicked again', () => {
        render(<FAQ />);

        const question1 = screen.getByText('平台有提供免費試用嗎？');
        const item1 = screen.getByTestId('faq-item-1');

        // Click to open
        fireEvent.click(question1);
        expect(item1.getAttribute('open')).toBe("");

        // Click to close
        fireEvent.click(question1);
        expect(item1.getAttribute('open')).toBeNull();
    });
});
