#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> boots(n);
    for (int &boot : boots) cin >> boot;
    vector<int> sorted = boots;
    sort(sorted.begin(), sorted.end());
    vector<vector<int>> counts(4, vector<int>(4));
    for (int i = 0; i < n; i++) counts[boots[i]][sorted[i]]++;
    int swaps = 0;
    for (auto [one, other] : {pair{1, 2}, pair{1, 3}, pair{2, 3}}) swaps += min(counts[one][other], counts[other][one]);
    swaps += 2 * abs(counts[1][2] - counts[2][1]);
    cout << swaps << '\n';
}
