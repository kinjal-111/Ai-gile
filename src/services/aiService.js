import { getDummyResponse } from "./dummyDataService";
import { getOpenAIResponse } from "./openaiService";

// Global toggle state - can be controlled from App component
let useDummyData = false;

export const setUseDummyData = (value) => {
    useDummyData = value;
};

export const getUseDummyData = () => {
    return useDummyData;
};

export const getAIResponse = async (userInput, prompt) => {
    if (useDummyData) {
        // Simulate API delay for realistic experience
        await new Promise(resolve => setTimeout(resolve, 1000));
        return getDummyResponse(prompt);
    } else {
        return getOpenAIResponse(userInput, prompt);
    }
}; 