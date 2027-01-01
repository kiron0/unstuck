#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Thing {
    long long need, stock, price;
};

bool works(const vector<Thing>& things, long long money, long long pots) {
    for (const Thing& thing : things) {
        long long missing = max(0LL, thing.need * pots - thing.stock);
        if (missing > money / thing.price) return false;
        money -= missing * thing.price;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long money;
    cin >> n >> money;
    vector<Thing> things(n);
    long long low = 0, high = 4000000000000LL;
    for (Thing& thing : things) {
        cin >> thing.need >> thing.stock >> thing.price;
        high = min(high, (thing.stock + money / thing.price) / thing.need);
    }

    while (low < high) {
        long long middle = (low + high + 1) / 2;
        if (works(things, money, middle)) low = middle;
        else high = middle - 1;
    }
    cout << low << "\n";
}
