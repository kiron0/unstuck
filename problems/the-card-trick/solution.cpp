#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    deque<int> pile;
    for (int card = n; card >= 1; card--) {
        for (int i = 0; i < k && !pile.empty(); i++) {
            pile.push_front(pile.back());
            pile.pop_back();
        }
        pile.push_front(card);
    }
    for (int card : pile) cout << card << ' ';
    cout << '\n';
}
