#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, s;
    cin >> n >> s;
    vector<int> coins(n);
    for (int& coin : coins) cin >> coin;

    vector<int> fewest = {0};
    for (int price = 1;; price++) {
        int least = s + 1;
        for (int coin : coins) {
            if (coin <= price) least = min(least, fewest[price - coin] + 1);
        }
        if (least > s) {
            cout << price << '\n';
            return 0;
        }
        fewest.push_back(least);
    }
}
