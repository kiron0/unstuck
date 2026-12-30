#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> cards;
    for (int i = 0; i < n; i++) {
        int card;
        cin >> card;
        if (int(cards.size()) < k || cards[cards.size() - k] != card) cards.push_back(card);
    }
    cout << cards.size() << '\n';
    for (size_t i = 0; i < cards.size(); i++) cout << cards[i] << (i + 1 < cards.size() ? ' ' : '\n');
}
