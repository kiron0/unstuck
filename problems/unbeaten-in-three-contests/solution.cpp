#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> bakers(n);
    for (auto &[first, second, third] : bakers) cin >> first >> second >> third;
    sort(bakers.begin(), bakers.end());

    vector<int> tree(n + 1, INT_MAX);
    int unbeaten = 0;
    for (auto [first, second, third] : bakers) {
        int best = INT_MAX;
        for (int place = second - 1; place > 0; place -= place & -place) best = min(best, tree[place]);
        if (best > third) unbeaten++;
        for (int place = second; place <= n; place += place & -place) tree[place] = min(tree[place], third);
    }
    cout << unbeaten << '\n';
}
