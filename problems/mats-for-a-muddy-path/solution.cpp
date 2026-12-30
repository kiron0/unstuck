#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, l;
    string path;
    cin >> n >> k >> l >> path;
    vector<int> muddy(n + 1);
    for (int i = 0; i < n; i++) muddy[i + 1] = muddy[i] + (path[i] == '#');
    vector<pair<int, int>> best(n + 1);
    auto walk = [&](int price) {
        for (int i = 1; i <= n; i++) {
            int start = max(0, i - l);
            pair<int, int> mat(best[start].first + muddy[i] - muddy[start] - price, best[start].second - 1);
            best[i] = max(best[i - 1], mat);
        }
        return best[n];
    };
    int low = 0, high = l;
    while (low < high) {
        int middle = (low + high) / 2;
        if (-walk(middle).second <= k) {
            high = middle;
        } else {
            low = middle + 1;
        }
    }
    cout << walk(low).first + (long long)low * k << '\n';
}
