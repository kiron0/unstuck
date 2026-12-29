#include <bits/stdc++.h>
using namespace std;

int m;
vector<long long> stones;
vector<signed char> known;

bool good(int used, long long left) {
    if (known[used] >= 0) return known[used];
    known[used] = 0;
    for (int stone = m - 1; stone >= 0; stone--) {
        if (used >> stone & 1) continue;
        if (stones[stone] > left || !good(used | 1 << stone, left - stones[stone])) {
            known[used] = 1;
            break;
        }
    }
    return known[used];
}

int main() {
    long long rock;
    cin >> m >> rock;
    stones.resize(m);
    for (long long& stone : stones) cin >> stone;
    sort(stones.begin(), stones.end());

    int answer = 0;
    if (accumulate(stones.begin(), stones.end(), 0LL) > rock) {
        known.assign(1 << m, -1);
        for (int stone = 0; stone < m; stone++) {
            if (stones[stone] > rock || !good(1 << stone, rock - stones[stone])) answer++;
        }
    }
    cout << answer << '\n';
}
