#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int top = 200000;
    int n, plank, lengths = 0;
    cin >> n;
    vector<bool> exists(top + 1);
    while (n--) {
        cin >> plank;
        exists[plank] = true;
    }
    for (int piece = 1; piece <= top; piece++) {
        int common = 0;
        for (int i = piece; i <= top; i += piece)
            if (exists[i]) common = gcd(common, i);
        lengths += common == piece;
    }
    cout << lengths << "\n";
}
