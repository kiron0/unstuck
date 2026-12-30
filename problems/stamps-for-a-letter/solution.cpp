#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, price;
    cin >> n >> price;
    vector<int> stamps(n);
    for (int& stamp : stamps) cin >> stamp;

    const int prime = 1'000'000'007;
    vector<vector<int>> ways(n + 1, vector<int>(price + 1));
    ways[0][0] = 1;
    for (int kinds = 1; kinds <= n; kinds++) {
        int stamp = stamps[kinds - 1];
        for (int sum = 0; sum <= price; sum++) {
            ways[kinds][sum] = ways[kinds - 1][sum];
            if (sum >= stamp) ways[kinds][sum] = (ways[kinds][sum] + ways[kinds][sum - stamp]) % prime;
        }
    }
    cout << ways[n][price] << '\n';
}
