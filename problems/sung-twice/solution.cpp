#include <bits/stdc++.h>
using namespace std;

const long long MOD = (1LL << 61) - 1;

long long times(long long a, long long b) {
    return (__int128)a * b % MOD;
}

int main() {
    string song;
    cin >> song;
    int n = song.size();

    vector<long long> value(n + 1), power(n + 1, 1);
    for (int i = 0; i < n; i++) {
        value[i + 1] = (times(value[i], 131) + song[i] - 'a' + 1) % MOD;
        power[i + 1] = times(power[i], 131);
    }

    auto firstStart = [&](int length) {
        unordered_map<long long, int> known;
        int start = 0;
        for (int i = 0; i + length <= n; i++) {
            long long key = (value[i + length] - times(value[i], power[length]) + MOD) % MOD;
            auto [place, isNew] = known.insert({key, i + 1});
            if (!isNew && (start == 0 || place->second < start)) start = place->second;
        }
        return start;
    };

    int works = 0, fails = n;
    while (fails - works > 1) {
        int middle = (works + fails) / 2;
        if (firstStart(middle)) works = middle;
        else fails = middle;
    }

    cout << works << ' ' << (works ? firstStart(works) : 0) << '\n';
}
