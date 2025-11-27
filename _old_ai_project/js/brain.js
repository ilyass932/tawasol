export class Brain {
    constructor() {
        this.memory = [];
        this.load();
    }

    // Normalize text: remove diacritics, unify alefs, lowercase
    normalize(text) {
        if (!text) return "";
        return text
            .toLowerCase()
            .replace(/[إأآا]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .replace(/[\u064B-\u065F]/g, '') // Remove Tashkeel
            .replace(/[^\w\s\u0600-\u06FF]/g, '') // Remove punctuation
            .trim();
    }

    // Calculate similarity between two strings (Levenshtein Distance based)
    calculateSimilarity(s1, s2) {
        const longer = s1.length > s2.length ? s1 : s2;
        const shorter = s1.length > s2.length ? s2 : s1;
        const longerLength = longer.length;
        if (longerLength === 0) {
            return 1.0;
        }
        return (longerLength - this.editDistance(longer, shorter)) / parseFloat(longerLength);
    }

    editDistance(s1, s2) {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        const costs = new Array();
        for (let i = 0; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= s2.length; j++) {
                if (i == 0)
                    costs[j] = j;
                else {
                    if (j > 0) {
                        let newValue = costs[j - 1];
                        if (s1.charAt(i - 1) != s2.charAt(j - 1))
                            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                        costs[j - 1] = lastValue;
                        lastValue = newValue;
                    }
                }
            }
            if (i > 0)
                costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    }

    teach(question, answer) {
        const normalizedQ = this.normalize(question);
        // Check if already exists to update
        const existingIndex = this.memory.findIndex(item => item.normalizedQ === normalizedQ);

        if (existingIndex !== -1) {
            this.memory[existingIndex].answer = answer;
            this.memory[existingIndex].originalQ = question; // Update original casing/format
        } else {
            this.memory.push({
                normalizedQ: normalizedQ,
                originalQ: question,
                answer: answer
            });
        }
        this.save();
        return "تم الحفظ بنجاح!";
    }

    ask(question) {
        const normalizedQ = this.normalize(question);
        let bestMatch = null;
        let highestScore = 0;

        for (const item of this.memory) {
            const score = this.calculateSimilarity(normalizedQ, item.normalizedQ);
            if (score > highestScore) {
                highestScore = score;
                bestMatch = item;
            }
        }

        // Threshold for understanding
        if (highestScore > 0.6) {
            return bestMatch.answer;
        } else {
            return null; // Don't know
        }
    }

    save() {
        localStorage.setItem('ai_memory', JSON.stringify(this.memory));
    }

    load() {
        const data = localStorage.getItem('ai_memory');
        if (data) {
            this.memory = JSON.parse(data);
        }
    }
}
