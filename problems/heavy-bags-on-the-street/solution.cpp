#include <bits/stdc++.h>
using namespace std;

vector<long long> total, before, now;

void fill(int from, int to, int low, int high) {
    if (from > to) return;
    int middle = (from + to) / 2, best = low;
    now[middle] = LLONG_MAX;
    for (int start = low; start <= min(high, middle - 1); start++) {
        long long bag = total[middle] - total[start];
        long long tired = before[start] + bag * bag;
        if (tired < now[middle]) {
            now[middle] = tired;
            best = start;
        }
    }
    fill(from, middle - 1, low, best);
    fill(middle + 1, to, best, high);
}

int main() {
    int n, k;
    cin >> n >> k;
    total.assign(n + 1, 0);
    before.assign(n + 1, 0);
    now.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> total[i];
        total[i] += total[i - 1];
        before[i] = total[i] * total[i];
    }
    for (int trips = 2; trips <= k; trips++) {
        fill(trips, n, trips - 1, n - 1);
        swap(before, now);
    }
    cout << before[n] << '\n';
}
