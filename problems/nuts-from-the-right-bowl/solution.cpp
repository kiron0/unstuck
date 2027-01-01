#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> bowls(n);
    long long total = 0;
    for (auto &[nuts, limit] : bowls) {
        cin >> nuts >> limit;
        total ^= nuts % (limit + 1);
    }

    for (int i = 0; i < n && total > 0; i++) {
        auto [nuts, limit] = bowls[i];
        long long block = limit + 1, wanted = total ^ (nuts % block);
        long long rest = nuts / block * block + wanted;
        if (rest >= nuts) rest -= block;
        if (wanted <= limit && rest >= 0) {
            cout << i + 1 << ' ' << nuts - rest << '\n';
            return 0;
        }
    }
    cout << "0 0\n";
}
