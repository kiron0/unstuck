#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    cin >> n;
    vector<int> heights(n);
    for (int& height : heights) cin >> height;
    vector<int> sorted = heights;
    sort(sorted.begin(), sorted.end());
    vector<long long> tree(n + 1);
    long long total = 0;
    for (int height : heights) {
        int rank = lower_bound(sorted.begin(), sorted.end(), height) - sorted.begin() + 1;
        long long ending = 1;
        for (int i = rank - 1; i > 0; i -= i & -i) ending += tree[i];
        ending %= mod;
        for (int i = rank; i <= n; i += i & -i) tree[i] = (tree[i] + ending) % mod;
        total = (total + ending) % mod;
    }
    cout << total << "\n";
}
