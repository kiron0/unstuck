#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> planks(n);
    for (long long& plank : planks) cin >> plank;
    long long limit = planks.back(), cuts = 0;
    for (int i = n - 2; i >= 0; i--) {
        long long pieces = (planks[i] + limit - 1) / limit;
        cuts += pieces - 1;
        limit = planks[i] / pieces;
    }
    cout << cuts << "\n";
}
