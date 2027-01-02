#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    unordered_map<string, int> numbers;
    vector<int> needed;
    string word, text;
    for (int i = 0; i < k; i++) {
        cin >> word;
        auto [place, is_new] = numbers.try_emplace(word, int(needed.size()));
        if (is_new) needed.push_back(0);
        needed[place->second]++;
    }
    cin >> text;
    const int width = int(word.size()), length = int(text.size());
    vector<int> number(length, -1);
    for (int i = 0; i + width <= length; i++) {
        auto found = numbers.find(text.substr(i, width));
        if (found != numbers.end()) number[i] = found->second;
    }
    int places = 0;
    for (int beginning = 0; beginning < width; beginning++) {
        vector<int> room = needed;
        int left = beginning;
        for (int right = beginning; right + width <= length; right += width) {
            if (number[right] < 0) {
                for (; left < right; left += width) room[number[left]]++;
                left = right + width;
                continue;
            }
            room[number[right]]--;
            for (; room[number[right]] < 0; left += width) room[number[left]]++;
            if (right + width - left == k * width) places++;
        }
    }
    cout << places << "\n";
}
