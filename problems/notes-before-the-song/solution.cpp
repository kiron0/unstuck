#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string song;
    cin >> song;
    const unsigned long long prime = (1ULL << 61) - 1, base = 911382323;
    auto times = [&](unsigned long long one, unsigned long long other) {
        return (unsigned long long)((__uint128_t)one * other % prime);
    };

    unsigned long long forwards = 0, backwards = 0, power = 1;
    size_t good = 0;
    for (size_t i = 0; i < song.size(); i++) {
        forwards = (times(forwards, base) + song[i]) % prime;
        backwards = (backwards + times(song[i], power)) % prime;
        power = times(power, base);
        if (forwards == backwards) good = i + 1;
    }
    string front = song.substr(good);
    reverse(front.begin(), front.end());
    cout << front << song << '\n';
}
