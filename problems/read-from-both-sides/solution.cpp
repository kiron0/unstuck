#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<string> words(n);
    unordered_set<string> all;
    for (string& word : words) {
        cin >> word;
        all.insert(word);
    }

    auto same = [](const string& text) { return equal(text.begin(), text.begin() + text.size() / 2, text.rbegin()); };
    long long pairs = 0;
    for (string& word : words) {
        string turned(word.rbegin(), word.rend());
        int length = word.size();
        if (turned != word && all.count(turned)) pairs++;
        for (int cut = 1; cut < length; cut++) {
            if (same(word.substr(cut)) && all.count(turned.substr(length - cut))) pairs++;
            if (same(word.substr(0, cut)) && all.count(turned.substr(0, length - cut))) pairs++;
        }
    }
    cout << pairs << '\n';
}
