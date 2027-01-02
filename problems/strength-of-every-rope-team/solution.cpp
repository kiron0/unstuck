#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    cin >> n;
    vector<long long> climbers(n), sums(n + 1), totals(n + 2);
    vector<int> left(n, -1), right(n, n), stack;
    for (int i = 0; i < n; i++) {
        cin >> climbers[i];
        sums[i + 1] = (sums[i] + climbers[i]) % mod;
        while (!stack.empty() && climbers[stack.back()] >= climbers[i]) {
            right[stack.back()] = i;
            stack.pop_back();
        }
        if (!stack.empty()) left[i] = stack.back();
        stack.push_back(i);
    }
    for (int i = 0; i <= n; i++) totals[i + 1] = (totals[i] + sums[i]) % mod;

    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long starts = i - left[i], ends = right[i] - i;
        long long over_ends = (totals[right[i] + 1] - totals[i + 1] + mod) % mod;
        long long over_starts = (totals[i + 1] - totals[left[i] + 1] + mod) % mod;
        long long all = (starts * over_ends - ends * over_starts) % mod + mod;
        answer = (answer + climbers[i] % mod * (all % mod)) % mod;
    }
    cout << answer << "\n";
}
