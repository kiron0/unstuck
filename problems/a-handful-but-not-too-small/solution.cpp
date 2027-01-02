#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, l, r, total = 0;
    cin >> n >> l >> r;
    const long long block = l + r;
    vector<long long> bowls(n);
    for (long long& nuts : bowls) {
        cin >> nuts;
        total ^= nuts % block / l;
    }
    auto sizes_up_to = [&](long long limit, long long value) -> long long {
        if (limit < 0) return 0;
        long long from = value * l;
        long long length = max(0LL, min(from + l, block) - from);
        long long rest = (limit + 1) % block;
        return (limit + 1) / block * length + min(length, max(0LL, rest - from));
    };
    int answer = 0;
    if (total != 0) {
        for (long long nuts : bowls) {
            long long target = (nuts % block / l) ^ total;
            if (sizes_up_to(nuts - l, target) > sizes_up_to(nuts - r - 1, target)) answer++;
        }
    }
    cout << answer << "\n";
}
