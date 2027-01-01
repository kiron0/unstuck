#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> flowers(n), total(m + 1);
    for (int &kind : flowers) {
        cin >> kind;
        total[kind]++;
    }

    auto works = [&](int length) {
        vector<int> outside = total;
        int broken = 0;
        for (int i = 0; i < length; i++) outside[flowers[i]]--;
        for (int count : outside) broken += count > n / m;
        for (int i = length; broken > 0 && i < n; i++) {
            if (--outside[flowers[i]] == n / m) broken--;
            if (++outside[flowers[i - length]] == n / m + 1) broken++;
        }
        return broken == 0;
    };

    int low = -1, high = n;
    while (high - low > 1) {
        int middle = (low + high) / 2;
        (works(middle) ? high : low) = middle;
    }
    cout << high << '\n';
}
