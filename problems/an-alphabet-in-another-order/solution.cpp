#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> before(26);
    int left = 0;
    string word, next;
    bool sorted = true;
    while (n--) {
        cin >> next;
        for (char letter : next) left |= 1 << (letter - 'a');
        auto [one, other] = mismatch(word.begin(), word.end(), next.begin(), next.end());
        if (one != word.end()) {
            if (other == next.end()) sorted = false;
            else before[*other - 'a'] |= 1 << (*one - 'a');
        }
        word = next;
    }
    string order;
    while (left && sorted) {
        int letter = 0;
        while (letter < 26 && (!(left >> letter & 1) || before[letter] & left)) letter++;
        if (letter == 26) sorted = false;
        else {
            order += char('a' + letter);
            left ^= 1 << letter;
        }
    }
    cout << (sorted ? order : "wrong") << '\n';
}
