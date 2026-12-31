#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int mod = 1000000007;
    int n, t;
    cin >> n >> t;
    vector<int> weights(n), powers(n, 1);
    for (int &weight : weights) cin >> weight;
    sort(weights.begin(), weights.end());
    for (int i = 1; i < n; i++) powers[i] = 2 * powers[i - 1] % mod;
    int groups = 0;
    for (int left = 0, right = n - 1; left <= right;) {
        if (weights[left] + weights[right] > t) right--;
        else groups = (groups + powers[right - left++]) % mod;
    }
    cout << groups << '\n';
}
