#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> pile(n);
    for (int &stamp : pile) cin >> stamp;
    sort(pile.begin(), pile.end());
    pile.erase(unique(pile.begin(), pile.end()), pile.end());

    int longest = 0, before = 0, run = 0;
    for (size_t i = 0; i < pile.size(); i++) {
        if (i > 0 && pile[i] == pile[i - 1] + 1) {
            run++;
        } else {
            before = i > 0 && pile[i] == pile[i - 1] + 2 ? run : 0;
            run = 1;
        }
        longest = max(longest, before + 1 + run);
    }

    cout << longest << '\n';
}
