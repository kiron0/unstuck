#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string start, goal;
    int n;
    cin >> start >> goal >> n;
    unordered_set<string> left;
    while (n--) {
        string word;
        cin >> word;
        left.insert(word);
    }
    left.erase(start);

    vector<string> wave{start};
    for (int day = 0; !wave.empty(); day++) {
        vector<string> next;
        for (string& word : wave) {
            if (word == goal) {
                cout << day << '\n';
                return 0;
            }
            for (char& letter : word) {
                char old = letter;
                for (letter = 'a'; letter <= 'z'; letter++) {
                    if (left.erase(word)) next.push_back(word);
                }
                letter = old;
            }
        }
        swap(wave, next);
    }
    cout << -1 << '\n';
}
