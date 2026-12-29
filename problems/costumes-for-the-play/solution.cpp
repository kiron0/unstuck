#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector minutes(n + 1, vector<int>(m + 1));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) cin >> minutes[i][j];
    }

    vector<int> share(n + 1), price(m + 1), owner(m + 1), before(m + 1);
    for (int actor = 1; actor <= n; actor++) {
        vector<int> gaps(m + 1, INT_MAX);
        vector<bool> reached(m + 1);
        owner[0] = actor;
        int at = 0;
        do {
            reached[at] = true;
            int who = owner[at], change = INT_MAX, following = 0;
            for (int j = 1; j <= m; j++) {
                if (reached[j]) continue;
                int gap = minutes[who][j] - share[who] - price[j];
                if (gap < gaps[j]) {
                    gaps[j] = gap;
                    before[j] = at;
                }
                if (gaps[j] < change) {
                    change = gaps[j];
                    following = j;
                }
            }
            for (int j = 0; j <= m; j++) {
                if (reached[j]) {
                    share[owner[j]] += change;
                    price[j] -= change;
                } else {
                    gaps[j] -= change;
                }
            }
            at = following;
        } while (owner[at]);
        for (; at; at = before[at]) owner[at] = owner[before[at]];
    }

    long long total = 0;
    for (int j = 1; j <= m; j++) {
        if (owner[j]) total += minutes[owner[j]][j];
    }
    cout << total << '\n';
}
