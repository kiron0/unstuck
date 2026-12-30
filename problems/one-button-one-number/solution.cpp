#include <bits/stdc++.h>
using namespace std;

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long p, a, b;
        cin >> p >> a >> b;
        if (b == 1) {
            cout << 0 << '\n';
            continue;
        }
        long long size = 1;
        while (size * size < p) size++;
        unordered_map<long long, long long> after;
        after.reserve(size_t(size) * 2);
        long long value = b, jump = 1;
        for (long long presses = 0; presses < size; presses++) {
            after[value] = presses;
            value = value * a % p;
            jump = jump * a % p;
        }
        long long shown = 1, answer = -1;
        for (long long jumps = 1; jumps <= size && answer < 0; jumps++) {
            shown = shown * jump % p;
            auto found = after.find(shown);
            if (found != after.end()) answer = jumps * size - found->second;
        }
        cout << answer << '\n';
    }
}
